import {
  Box,
  Paper,
  Stack,
  Button,
  TextField,
  Typography,
  Autocomplete,
  Chip,
  AppBar,
  Toolbar,
  Container,
} from "@mui/material";

import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import toast from "react-hot-toast";

import {
  Save as SaveIcon,
  Publish as PublishIcon,
  ArrowBack as BackIcon,
} from "@mui/icons-material";

import BuilderCanvas from "../../components/cms/builder/BuilderCanvas";

import { cmsService } from "../../services/cmsService";

import type { Category, Tag, Section, Template } from "../../types/cms.types";

import { motion } from "framer-motion";

export default function PostEditorPage() {
  const navigate = useNavigate();

  const { postId } = useParams<{ postId: string }>();

  const [title, setTitle] = useState("");

  const [sections, setSections] = useState<Section[]>([]);

  const [categoryIds, setCategoryIds] = useState<string[]>([]);

  const [tagNames, setTagNames] = useState<string[]>([]);

  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(
    () => {
      const stored = sessionStorage.getItem("selectedTemplate");

      return stored ? JSON.parse(stored) : null;
    }
  );

  const [categories, setCategories] = useState<Category[]>([]);

  const [tags, setTags] = useState<Tag[]>([]);

  const [saving, setSaving] = useState(false);

  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    const loadTaxonomy = async () => {
      try {
        const [categoriesData, tagsData] = await Promise.all([
          cmsService.getCategories(),
          cmsService.getTags(),
        ]);

        setCategories(categoriesData);

        setTags(tagsData);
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
      })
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

          setCategoryIds(
            post.categories?.map((category) => category.id) ?? []
          );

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

    setSaving(true);

    try {
      if (!postId) {
        const post = await cmsService.createPost(payload);

        toast.success("Draft created");

        navigate(`/app/workspace/editor/${post.id}`, { replace: true });

        return true;
      }

      await cmsService.updatePost(postId, payload);

      toast.success("Draft updated");

      return true;
    } catch {
      toast.error("Failed to save draft");

      return false;
    } finally {
      setSaving(false);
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

    setPublishing(true);

    try {
      await cmsService.publishPost(postId);

      sessionStorage.removeItem("draft-builder-state");

      sessionStorage.removeItem("selectedTemplate");

      navigate("/app/my-content");

      toast.success("Post published successfully");
    } catch (error: any) {
      const message =
        error?.response?.data?.detail?.error?.message;

      toast.error(message ?? "Publish failed");
    } finally {
      setPublishing(false);
    }
  };

  if (!selectedTemplate && !postId) {
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Typography
          variant="h5"
          gutterBottom
        >
          No template selected
        </Typography>

        <Button
          variant="contained"
          onClick={() => navigate("/app/workspace")}
        >
          Select Template
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{
          borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
          background: (theme) =>
            theme.palette.mode === "dark"
              ? "rgba(15, 23, 42, 0.9)"
              : "rgba(255, 255, 255, 0.9)",
          backdropFilter: "blur(10px)",
        }}
      >
        <Toolbar sx={{ gap: 2 }}>
          <Button
            startIcon={<BackIcon />}
            onClick={() => navigate("/app/workspace")}
          >
            Back
          </Button>

          <Box sx={{ flex: 1 }} />

          <Stack
            direction="row"
            spacing={1}
          >
            <Button
              variant="outlined"
              startIcon={<SaveIcon />}
              onClick={handleSaveDraft}
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Draft"}
            </Button>

            <Button
              variant="outlined"
              onClick={handleSaveDraftAndExit}
              disabled={saving}
            >
              Save & Exit
            </Button>

            <Button
              variant="contained"
              startIcon={<PublishIcon />}
              onClick={handlePublish}
              disabled={!postId || publishing}
              sx={{
                background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
              }}
            >
              {publishing ? "Publishing..." : "Publish"}
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container
        maxWidth="xl"
        sx={{ py: 4, flex: 1 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Stack spacing={3}>
            <Box>
              <Typography
                variant="h4"
                fontWeight={700}
                gutterBottom
              >
                {postId ? "Edit Post" : "Create New Post"}
              </Typography>

              {postId && (
                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  Draft ID: {postId}
                </Typography>
              )}
            </Box>

            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                border: (theme) => `1px solid ${theme.palette.divider}`,
              }}
            >
              <Stack spacing={3}>
                <TextField
                  fullWidth
                  label="Post Title"
                  placeholder="Enter a compelling title for your post..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  slotProps={{
                    htmlInput: {
                      maxLength: 200,
                    },
                  }}
                  helperText={`${title.length}/200 characters`}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      fontSize: "1.25rem",
                      fontWeight: 600,
                    },
                  }}
                />

                <Stack
                  direction={{ xs: "column", md: "row" }}
                  spacing={2}
                >
                  <Autocomplete
                    multiple
                    options={categories}
                    getOptionLabel={(option) => option.name}
                    value={categories.filter((category) =>
                      categoryIds.includes(category.id)
                    )}
                    onChange={(_, value) =>
                      setCategoryIds(value.map((category) => category.id))
                    }
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Categories"
                        placeholder="Select categories..."
                      />
                    )}
                    renderTags={(value, getTagProps) =>
                      value.map((option, index) => (
                        <Chip
                          label={option.name}
                          {...getTagProps({ index })}
                          sx={{
                            background: "rgba(59, 130, 246, 0.1)",
                            color: "#3b82f6",
                          }}
                        />
                      ))
                    }
                    sx={{ minWidth: 300 }}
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
                          {...getTagProps({ index })}
                          sx={{
                            background: "rgba(139, 92, 246, 0.1)",
                            color: "#8b5cf6",
                          }}
                        />
                      ))
                    }
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Tags"
                        placeholder="Add tags..."
                      />
                    )}
                    sx={{ minWidth: 300 }}
                  />
                </Stack>
              </Stack>
            </Paper>

            {selectedTemplate && (
              <Box>
                <Typography
                  variant="h6"
                  fontWeight={600}
                  gutterBottom
                >
                  Content Builder
                </Typography>

                <BuilderCanvas
                  sections={sections}
                  template={selectedTemplate}
                  postId={postId ?? null}
                  onChange={setSections}
                />
              </Box>
            )}
          </Stack>
        </motion.div>
      </Container>
    </Box>
  );
}
