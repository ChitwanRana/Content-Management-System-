import {
  Box,
  Card,
  Stack,
  Button,
  TextField,
  Typography,
  Autocomplete,
  Chip,
  Tabs,
  Tab,
  alpha,
} from "@mui/material";
import {
  Save,
  ExitToApp,
  Publish,
  Edit,
  Visibility,
} from "@mui/icons-material";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import BuilderCanvas from "../../components/cms/builder/BuilderCanvas";
import PreviewPanel from "../../components/cms/render/PreviewPanel";
import { cmsService } from "../../services/cmsService";
import type { Category, Tag, Section, Template } from "../../types/cms.types";

export default function PostEditorPage() {
  const navigate = useNavigate();
  const { postId } = useParams<{ postId: string }>();

  // Track initial state safely via a function to avoid memory leaks
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(
    () => {
      const stored = sessionStorage.getItem("selectedTemplate");
      return stored ? JSON.parse(stored) : null;
    },
  );

  // FIX 1: Isolate new drafts dynamically by template ID so Template 1 & Template 2 never mix
  const storageKey = useMemo(() => {
    if (postId) return `cms-post-${postId}`;
    if (selectedTemplate?.id)
      return `cms-unsaved-template-${selectedTemplate.id}`;
    return "cms-unsaved-fallback";
  }, [postId, selectedTemplate?.id]);

  const [title, setTitle] = useState("");
  const [sections, setSections] = useState<Section[]>([]);
  const [categoryIds, setCategoryIds] = useState<string[]>([]);
  const [tagNames, setTagNames] = useState<string[]>([]);

  const [categories, setCategories] = useState<Category[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [activeTab, setActiveTab] = useState(0);
  const [initialized, setInitialized] = useState(false);

  // Fetch structural Taxonomies
  useEffect(() => {
    const loadTaxonomy = async () => {
      try {
        const [cats, tgs] = await Promise.all([
          cmsService.getCategories(),
          cmsService.getTags(),
        ]);
        setCategories(cats);
        setTags(tgs);
      } catch {
        toast.error("Failed to load taxonomy");
      }
    };
    void loadTaxonomy();
  }, []);

  // Sync / Load Initial Workspace Data safely without race conditions
  useEffect(() => {
    const loadEditor = async () => {
      setInitialized(false); // Reset gatekeeper flag on storage key transformation shifts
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
            sessionStorage.setItem(
              "selectedTemplate",
              JSON.stringify(parsed.template),
            );
          }
          setInitialized(true);
          return;
        }

        // Fetch saved draft from database if local cache doesn't exist
        if (postId) {
          const post = await cmsService.getPost(postId);
          setTitle(post.title ?? "");
          setSections(post.content ?? []);
          setCategoryIds(post.categories?.map((c: Category) => c.id) ?? []);
          setTagNames(post.tags?.map((t: Tag) => t.name) ?? []);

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
      } catch (err) {
        console.error(err);
        toast.error("Failed to load draft data assets cleanly");
        setInitialized(true);
      }
    };
    void loadEditor();
  }, [postId, storageKey]);

  // FIX 2: Safe Auto-Save Hook with structural dependency safeguards
  useEffect(() => {
    if (!initialized) return;

    // Prevent wiping out localStorage with uninitialized states if template data drops
    if (!postId && !selectedTemplate) return;

    const dataToSave = {
      title,
      sections,
      categoryIds,
      tagNames,
      template: selectedTemplate,
      updatedAt: Date.now(),
    };

    localStorage.setItem(storageKey, JSON.stringify(dataToSave));
  }, [
    initialized,
    storageKey,
    title,
    sections,
    categoryIds,
    tagNames,
    selectedTemplate,
    postId,
  ]);

  const handleSaveDraft = async (): Promise<boolean> => {
    if (title.trim().length < 5) {
      toast.error("Title must contain at least 5 characters");
      return false;
    }
    if (!selectedTemplate) {
      toast.error("Template tracking reference is missing");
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
          // FIX 3: Clear template-specific fallback key safely so it won't bleed into next workspace session
          localStorage.removeItem(
            `cms-unsaved-template-${selectedTemplate.id}`,
          );
        }

        toast.success("Draft created successfully");
        sessionStorage.removeItem("selectedTemplate");
        navigate(`/app/workspace/editor/${post.id}`, { replace: true });
        return true;
      }

      await cmsService.updatePost(postId, payload);
      toast.success("Draft updated successfully");
      return true;
    } catch {
      toast.error("Failed to save draft details to server");
      return false;
    }
  };

  const handleSaveDraftAndExit = async () => {
    const success = await handleSaveDraft();
    if (success) {
      sessionStorage.removeItem("selectedTemplate");
      navigate("/app/workspace");
    }
  };

  const handlePublish = async () => {
    if (!postId) {
      toast.error("Save your current draft before publishing");
      return;
    }
    try {
      await cmsService.publishPost(postId);
      localStorage.removeItem(storageKey);
      sessionStorage.removeItem("selectedTemplate");
      toast.success("Post successfully published!");
      navigate("/app/my-content");
    } catch (error: any) {
      const message = error?.response?.data?.detail?.error?.message;
      toast.error(message ?? "Publish sequence failed");
    }
  };

  if (!selectedTemplate && !postId && initialized) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
          Post Editor
        </Typography>
        <Typography color="text.secondary">
          No template selected. Please choose a template from the dashboard
          workspace setup configuration views.
        </Typography>
      </Box>
    );
  }
  return (
    <Box>
      <Box
        sx={{
          mb: 3,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
            Post Editor
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {postId ? "Editing active draft" : "Create new post"}
          </Typography>
        </Box>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            variant="outlined"
            size="small"
            startIcon={<Save fontSize="small" />}
            onClick={handleSaveDraft}
          >
            Save Draft
          </Button>
          <Button
            variant="outlined"
            size="small"
            color="inherit"
            startIcon={<ExitToApp fontSize="small" />}
            onClick={handleSaveDraftAndExit}
          >
            Save & Exit
          </Button>
          <Button
            variant="contained"
            size="small"
            startIcon={<Publish fontSize="small" />}
            onClick={handlePublish}
          >
            Publish
          </Button>
        </Box>
      </Box>

      <Card
        sx={{ borderRadius: 2, border: `1px solid ${alpha("#e2e8f0", 0.6)}` }}
      >
        <Stack spacing={2} sx={{ p: 3 }}>
          <Tabs value={activeTab} onChange={(_, value) => setActiveTab(value)}>
            <Tab
              label="Editor"
              icon={<Edit fontSize="small" />}
              iconPosition="start"
            />
            <Tab
              label="Preview"
              icon={<Visibility fontSize="small" />}
              iconPosition="start"
            />
          </Tabs>

          <TextField
            fullWidth
            size="small"
            label="Post Title"
            value={title}
            slotProps={{ htmlInput: { maxLength: 200 } }}
            helperText={`${title.length}/200`}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Autocomplete
            multiple
            size="small"
            options={categories}
            getOptionLabel={(option) => option.name}
            value={categories.filter((cat) => categoryIds.includes(cat.id))}
            onChange={(_, value) => setCategoryIds(value.map((cat) => cat.id))}
            renderInput={(params) => (
              <TextField {...params} label="Categories" />
            )}
          />

          <Autocomplete
            multiple
            freeSolo
            size="small"
            options={tags.map((t) => t.name)}
            value={tagNames}
            onChange={(_, value) => setTagNames(value as string[])}
            renderTags={(value, getTagProps) =>
              value.map((option, index) => (
                <Chip
                  key={`${option}-${index}`}
                  label={option}
                  size="small"
                  {...getTagProps({ index })}
                  sx={{ height: 20, fontSize: "0.7rem" }}
                />
              ))
            }
            renderInput={(params) => <TextField {...params} label="Tags" />}
          />
          {activeTab === 0 && selectedTemplate && (
            <Box
              sx={{
                borderRadius: 2,
                border: `1px solid ${alpha("#e2e8f0", 0.6)}`,
                p: 2,
                bgcolor: alpha("#f1f5f9", 0.5),
              }}
            >
              <BuilderCanvas
                sections={sections}
                template={selectedTemplate}
                postId={postId ?? null}
                onChange={setSections}
              />
            </Box>
          )}

          {activeTab === 1 && (
            <Box
              sx={{
                borderRadius: 2,
                border: `1px solid ${alpha("#e2e8f0", 0.6)}`,
                p: 2,
                bgcolor: alpha("#f1f5f9", 0.5),
              }}
            >
              <PreviewPanel title={title} sections={sections} />
            </Box>
          )}
        </Stack>
      </Card>
    </Box>
  );
}
