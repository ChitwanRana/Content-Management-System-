import {
  Box,
  Paper,
  Stack,
  Button,
  TextField,
  Typography,
  Autocomplete,
  Chip,
  Tabs,
  Tab,
} from "@mui/material";

import { useEffect, useMemo, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import toast from "react-hot-toast";

import BuilderCanvas from "../../components/cms/builder/BuilderCanvas";
import PreviewPanel from "../../components/cms/render/PreviewPanel";

import { cmsService } from "../../services/cmsService";

import type { Category, Tag, Section, Template } from "../../types/cms.types";

export default function PostEditorPage() {
  const navigate = useNavigate();

  const { postId } = useParams<{
    postId: string;
  }>();

  const storageKey = useMemo(
    () => (postId ? `cms-post-${postId}` : "cms-unsaved-post"),
    [postId],
  );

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

  const [tags, setTags] = useState<Tag[]>([]);

  const [activeTab, setActiveTab] = useState(0);

  const [initialized, setInitialized] = useState(false);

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
    const loadEditor = async () => {
      try {
        const localData = localStorage.getItem(storageKey);

        if (localData) {
          const parsed = JSON.parse(localData);

          setTitle(parsed.title ?? "");

          setSections(parsed.sections ?? []);

          setCategoryIds(parsed.categoryIds ?? []);

          setTagNames(parsed.tagNames ?? []);

          if (parsed.template) {
            setSelectedTemplate(parsed.template);
          }

          setInitialized(true);

          return;
        }

        if (postId) {
          const post = await cmsService.getPost(postId);

          setTitle(post.title);

          setSections(post.content ?? []);

          setCategoryIds(post.categories?.map((category) => category.id) ?? []);

          setTagNames(post.tags?.map((tag) => tag.name) ?? []);

          if (post.template_id) {
            const template = await cmsService.getTemplate(post.template_id);

            setSelectedTemplate(template);

            sessionStorage.setItem(
              "selectedTemplate",
              JSON.stringify(template),
            );
          }
        }

        setInitialized(true);
      } catch {
        toast.error("Failed to load draft");

        setInitialized(true);
      }
    };

    void loadEditor();
  }, [postId, storageKey]);

  useEffect(() => {
    if (!initialized) {
      return;
    }

    localStorage.setItem(
      storageKey,
      JSON.stringify({
        title,
        sections,
        categoryIds,
        tagNames,
        template: selectedTemplate,
        updatedAt: Date.now(),
      }),
    );
  }, [
    initialized,
    storageKey,
    title,
    sections,
    categoryIds,
    tagNames,
    selectedTemplate,
  ]);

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

        const existing = localStorage.getItem(storageKey);

        if (existing) {
          localStorage.setItem(`cms-post-${post.id}`, existing);

          localStorage.removeItem("cms-unsaved-post");
        }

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

      localStorage.removeItem(storageKey);

      sessionStorage.removeItem("selectedTemplate");

      toast.success("Post published");

      navigate("/app/my-content");
    } catch (error: any) {
      const message = error?.response?.data?.detail?.error?.message;

      toast.error(message ?? "Publish failed");
    }
  };

  if (!selectedTemplate && !postId && initialized) {
    return (
      <Box p={4}>
        <Typography>No template selected.</Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        maxWidth: 1400,
        mx: "auto",
        p: 4,
      }}
    >
      <Paper
        elevation={4}
        sx={{
          p: 4,
          borderRadius: 3,
        }}
      >
        <Stack spacing={3}>
          <Typography variant="h4">Post Editor</Typography>

          {postId && (
            <Typography color="text.secondary">Draft ID: {postId}</Typography>
          )}

          <Tabs value={activeTab} onChange={(_, value) => setActiveTab(value)}>
            <Tab label="Editor" />
            <Tab label="Preview" />
          </Tabs>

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
            onChange={(_, value) => setTagNames(value as string[])}
            renderTags={(value, getTagProps) =>
              value.map((option, index) => (
                <Chip
                  key={`${option}-${index}`}
                  label={option}
                  {...getTagProps({
                    index,
                  })}
                />
              ))
            }
            renderInput={(params) => <TextField {...params} label="Tags" />}
          />

          {activeTab === 0 && selectedTemplate && (
            <BuilderCanvas
              sections={sections}
              template={selectedTemplate}
              postId={postId ?? null}
              onChange={setSections}
            />
          )}

          {activeTab === 1 && (
            <PreviewPanel title={title} sections={sections} />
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
