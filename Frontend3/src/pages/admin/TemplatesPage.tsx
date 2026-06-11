import { useEffect, useState, useCallback } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  useTheme,
  alpha,
  Grid,
  Skeleton,
  Avatar,
} from "@mui/material";
import {
  Style,
  Add,
  Delete,
  ViewList,
} from "@mui/icons-material";
import { adminService } from "../../services/adminService";
import type { Template } from "../../types/admin.types";

export default function TemplatesPage() {
  const theme = useTheme();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [templateName, setTemplateName] = useState("");
  const [templateSchema, setTemplateSchema] = useState("{}");
  const [actionLoading, setActionLoading] = useState(false);

  const loadTemplates = useCallback(async () => {
    try {
      const data = await adminService.getTemplates();
      setTemplates(data);
    } catch (error) {
      console.error("Failed to load templates:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTemplates();
  }, [loadTemplates]);

  const handleCreate = async () => {
    setActionLoading(true);
    try {
      let schemaObj = {};
      try {
        schemaObj = JSON.parse(templateSchema);
      } catch {
        // invalid JSON, use empty
      }
      await adminService.createTemplate(templateName, schemaObj);
      setCreateDialogOpen(false);
      setTemplateName("");
      setTemplateSchema("{}");
      loadTemplates();
    } catch (error) {
      console.error("Failed to create template:", error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedTemplate) return;
    setActionLoading(true);
    try {
      await adminService.deleteTemplate(selectedTemplate.id);
      setDeleteDialogOpen(false);
      setSelectedTemplate(null);
      loadTemplates();
    } catch (error) {
      console.error("Failed to delete template:", error);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 1400, mx: "auto" }}>
      <Box sx={{ mb: 4, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
            Templates Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Create and manage post templates
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setCreateDialogOpen(true)}
          sx={{
            background: theme.customGradients.primary,
            fontWeight: 600,
          }}
        >
          Create Template
        </Button>
      </Box>

      {loading ? (
        <Grid container spacing={3}>
          {Array.from({ length: 4 }).map((_, i) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={i}>
              <Skeleton variant="rounded" height={160} sx={{ borderRadius: 3 }} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Grid container spacing={3}>
          {templates.map((template) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={template.id}>
              <Card
                sx={{
                  borderRadius: 3,
                  border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                  transition: "all 0.3s ease",
                  height: "100%",
                  "&:hover": {
                    borderColor: theme.palette.primary.main,
                    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
                    <Avatar
                      sx={{
                        width: 48,
                        height: 48,
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        color: theme.palette.primary.main,
                      }}
                    >
                      <Style />
                    </Avatar>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {template.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ fontFamily: "monospace" }}>
                        ID: {template.id.substring(0, 8)}...
                      </Typography>
                    </Box>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => {
                        setSelectedTemplate(template);
                        setDeleteDialogOpen(true);
                      }}
                    >
                      <Delete />
                    </IconButton>
                  </Box>
                  <Box
                    sx={{
                      p: 1.5,
                      borderRadius: 2,
                      bgcolor: alpha(theme.palette.background.default, 0.8),
                      border: `1px solid ${alpha(theme.palette.divider, 0.3)}`,
                    }}
                  >
                    <Typography variant="caption" color="text.secondary" sx={{ fontFamily: "monospace" }}>
                      Schema: {Object.keys(template.schema || {}).length} keys
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
          {templates.length === 0 && (
            <Grid size={{ xs: 12 }}>
              <Box
                sx={{
                  textAlign: "center",
                  py: 8,
                  borderRadius: 3,
                  border: `2px dashed ${alpha(theme.palette.divider, 0.5)}`,
                }}
              >
                <ViewList sx={{ fontSize: 48, color: "text.secondary", mb: 2 }} />
                <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
                  No templates yet
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Create your first template to get started
                </Typography>
              </Box>
            </Grid>
          )}
        </Grid>
      )}

      <Dialog open={createDialogOpen} onClose={() => setCreateDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create Template</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2, display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              label="Template Name"
              fullWidth
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              placeholder="e.g., Blog Post, Product Page"
            />
            <TextField
              label="Schema (JSON)"
              multiline
              rows={6}
              fullWidth
              value={templateSchema}
              onChange={(e) => setTemplateSchema(e.target.value)}
              placeholder='{"allowed_blocks": ["text", "image", "video"], "limits": {"max_sections": 10}}'
              sx={{ fontFamily: "monospace" }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleCreate}
            disabled={!templateName || actionLoading}
            sx={{ background: theme.customGradients.primary }}
          >
            Create
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Delete Template</DialogTitle>
        <DialogContent>
          <Typography sx={{ pt: 1 }}>
            Are you sure you want to delete <strong>{selectedTemplate?.name}</strong>? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleDelete}
            disabled={actionLoading}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
