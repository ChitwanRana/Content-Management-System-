import {
  Box,
  Paper,
  Stack,
  Button,
  TextField,
  Typography,
  Autocomplete,
  Chip,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import BuilderCanvas from "../../components/cms/builder/BuilderCanvas";
import { cmsService } from "../../services/cmsService";
import type { Category, Tag, Section, Template } from "../../types/cms.types";

export default function PostEditorPage() {
  const navigate = useNavigate();
  const { postId } = useParams<{
    postId: string;
  }>();

  const [title, setTitle] = useState("");

  const [sections, setSections] = useState<Section[]>([]);

  const [categoryIds, setCategoryIds] = useState<string[]>([]);

  const [tagNames, setTagNames] = useState<string[]>([]);

  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(
    () => {
      const stored = sessionStorage.getItem("selectedTemplate");

      return stored ? JSON.parse(stored) : null;
    },
  );

  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Category[]>([]);

  useEffect(() => {
    const loadTaxonomy = async () => {
      try {
        const [categories, tags] = await Promise.all([
          cmsService.getCategories(),
          cmsService.getTags(),
        ]);

        setCategories(categories);
        setTags(tags);
      } catch {
        toast.error("Failed to load taxonomy");
      }
    };

    void loadTaxonomy();
  }, []);

  useEffect(() => {
    sessionStorage.setItem(
      "draft-builder-state",
      JSON.stringify({
        title,
        sections,
        categoryIds,
        tagNames,
      }),
    );
  }, [title, sections, categoryIds, tagNames]);

  useEffect(() => {
    if (!postId) {
      return;
    }

    const loadDraft = async () => {
      try {
        const draftState = sessionStorage.getItem("draft-builder-state");

        if (draftState) {
          const parsed = JSON.parse(draftState);

          setTitle(parsed.title ?? "");

          setSections(parsed.sections ?? []);

          setCategoryIds(parsed.categoryIds ?? []);

          setTagNames(parsed.tagNames ?? []);
        }

        const post = await cmsService.getPost(postId);

        if (!draftState) {
          setTitle(post.title);

          setSections(post.content ?? []);

          setCategoryIds(post.categories?.map((category) => category.id) ?? []);

          setTagNames(post.tags?.map((tag) => tag.name) ?? []);
        }

        if (post.template_id && !selectedTemplate) {
          const template = await cmsService.getTemplate(post.template_id);

          setSelectedTemplate(template);

          sessionStorage.setItem("selectedTemplate", JSON.stringify(template));
        }
      } catch {
        toast.error("Failed to load draft");
      }
    };

    void loadDraft();
  }, [postId]);

  const handleSaveDraft = async (): Promise<boolean> => {
    if (title.trim().length < 5) {
      toast.error("Title must contain at least 5 characters");

      return false;
    }

    if (!selectedTemplate) {
      toast.error("Template missing");

      return false;
    }

    const payload = {
      title,
      content: sections,
      template_id: selectedTemplate.id,
      category_ids: categoryIds,
      tag_names: tagNames,
    };

    try {
      if (!postId) {
        const post = await cmsService.createPost(payload);

        toast.success("Draft created");

        navigate(`/app/workspace/editor/${post.id}`, {
          replace: true,
        });

        return true;
      }

      await cmsService.updatePost(postId, payload);

      toast.success("Draft updated");

      return true;
    } catch {
      toast.error("Failed to save draft");

      return false;
    }
  };

  const handleSaveDraftAndExit = async () => {
    const success = await handleSaveDraft();

    if (success) {
      navigate("/app/workspace");
    }
  };

  const handlePublish = async () => {
    if (!postId) {
      toast.error("Save draft first");

      return;
    }

    try {
      await cmsService.publishPost(postId);

      sessionStorage.removeItem("draft-builder-state");

      sessionStorage.removeItem("selectedTemplate");

      navigate("/app/my-content");
    } catch (error: any) {
      const message = error?.response?.data?.detail?.error?.message;

      toast.error(message ?? "Publish failed");
    }
  };

  if (!selectedTemplate && !postId) {
    return (
      <Box p={4}>
        <Typography>No template selected.</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{maxWidth:1400,max:"auto",}}>
      <Paper
       elevation={4}
        sx={{
          position:"sticky",
          bottom:16,
          p:2,
          borderRadius:3,
          zIndex:100
        }}
      >
        <Stack spacing={3}>
          <Typography variant="h4">Post Editor</Typography>

          {postId && (
            <Typography color="text.secondary">Draft ID: {postId}</Typography>
          )}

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

          <Autocomplete
            multiple
            options={categories}
            getOptionLabel={(option) => option.name}
            value={categories.filter((category) =>
              categoryIds.includes(category.id),
            )}
            onChange={(_, value) =>
              setCategoryIds(value.map((category) => category.id))
            }
            renderInput={(params) => (
              <TextField {...params} label="Categories" />
            )}
          />

          <Autocomplete
            multiple
            freeSolo
            options={tags.map((tag) => tag.name)}
            value={tagNames}
            onChange={(_, value) => setTagNames(value)}
            renderTags={(value, getTagProps) =>
              value.map((option, index) => (
                <Chip
                  label={option}
                  {...getTagProps({
                    index,
                  })}
                />
              ))
            }
            renderInput={(params) => <TextField {...params} label="Tags" />}
          />

          {selectedTemplate && (
            <BuilderCanvas
              sections={sections}
              template={selectedTemplate}
              postId={postId ?? null}
              onChange={setSections}
            />
          )}

          <Stack direction="row" spacing={2}>
            <Button variant="outlined" onClick={handleSaveDraft}>
              Save Draft
            </Button>

            <Button
              variant="outlined"
              color="secondary"
              onClick={handleSaveDraftAndExit}
            >
              Save Draft & Exit
            </Button>

            <Button variant="contained" onClick={handlePublish}>
              Publish
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
}
