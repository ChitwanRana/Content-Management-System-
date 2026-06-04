import {
  Alert,
  Box,
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import toast from "react-hot-toast";

import { useLocation, useNavigate, useParams } from "react-router-dom";

import { useState } from "react";

import { cmsService } from "../../services/cmsService";

import type { Template, Section } from "../../types/cms.types";
import BuilderCanvas from "../../components/cms/builder/BuilderCanvas";
export default function PostEditorPage() {
  const { postId: routePostId } = useParams();

  const navigate = useNavigate();

  const location = useLocation();

  const template = location.state?.template as Template | undefined;

  const [postId, setPostId] = useState<string | null>(routePostId ?? null);

  const [title, setTitle] = useState("");

  const [sections, setSections] = useState<Section[]>([]);

  const [categoryIds, setCategoryIds] = useState<string[]>([]);

  const [tagNames, setTagNames] = useState<string[]>([]);

  const [saving, setSaving] = useState(false);

  const validateDraft = () => {
    if (!template) {
      toast.error("Please select a template");

      return false;
    }

    if (title.trim().length < 5) {
      toast.error("Title must be at least 5 characters");

      return false;
    }

    return true;
  };

  const handleSaveDraft = async () => {
    try {
      if (!validateDraft()) {
        return;
      }

      setSaving(true);

      const payload = {
        title,
        content: sections,
        template_id: template!.id,
        category_ids: categoryIds,
        tag_names: tagNames,
      };

      if (!postId) {
        const post = await cmsService.createPost(payload);

        setPostId(post.id);

        navigate(`/app/workspace/${post.id}`, {
          replace: true,
        });

        toast.success("Draft created");
      } else {
        await cmsService.updatePost(postId, payload);

        toast.success("Draft updated");
      }
    } catch (error) {
      toast.error("Failed to save draft");
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    try {
      if (!validateDraft()) {
        return;
      }

      let currentId = postId;

      if (!currentId) {
        const post = await cmsService.createPost({
          title,
          content: sections,
          template_id: template!.id,
          category_ids: categoryIds,
          tag_names: tagNames,
        });

        currentId = post.id;

        setPostId(post.id);
      }

      await cmsService.publishPost(currentId);

      toast.success("Post published");
    } catch (error: any) {
      const message = error?.response?.data?.detail?.error?.message;

      if (message?.includes("at least one section")) {
        toast("Add at least one section before publishing.", { icon: "⚠️" });

        return;
      }

      toast.error("Unable to publish post");
    }
  };

  return (
    <Box p={4}>
      <Paper
        sx={{
          p: 4,
          minHeight: "80vh",
        }}
      >
        <Stack spacing={3}>
          <Typography variant="h4">Post Editor</Typography>

          {postId && (
            <Typography color="text.secondary">Post ID: {postId}</Typography>
          )}

          {template && <Alert severity="info">Template: {template.name}</Alert>}

          <TextField
            fullWidth
            label="Post Title"
            value={title}
            slotProps={{
              htmlInput: {
                maxLength: 200,
              },
            }}
            helperText={`${title.length}/200`}
            onChange={(e) => setTitle(e.target.value)}
          />

          {template && (
            <BuilderCanvas
              sections={sections}
              template={template}
              onChange={setSections}
            />
          )}

          {!postId && (
            <Alert severity="warning">
              Save draft first to enable media uploads.
            </Alert>
          )}

          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              onClick={handleSaveDraft}
              disabled={saving}
            >
              Save Draft
            </Button>

            <Button
              color="success"
              variant="contained"
              onClick={handlePublish}
              disabled={saving}
            >
              Publish
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
}
