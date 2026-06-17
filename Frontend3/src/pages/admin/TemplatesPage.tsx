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
    <Box>
      <Box sx={{ mb: 3, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 2 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
            Templates Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Create and manage post templates
          </Typography>
        </Box>
        <Button
          variant="contained"
          size="small"
          startIcon={<Add sx={{ fontSize: 18 }} />}
          onClick={() => setCreateDialogOpen(true)}
        >
          Create Template
        </Button>
      </Box>

      {loading ? (
        <Grid container spacing={1.5}>
          {Array.from({ length: 4 }).map((_, i) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={i}>
              <Skeleton variant="rounded" height={120} sx={{ borderRadius: 2 }} />
            </Grid>
          ))}
        </Grid>
      ) : templates.length === 0 ? (
        <Card sx={{ borderRadius: 2, border: `1px solid ${theme.palette.divider}` }}>
          <CardContent sx={{ p: 4, textAlign: "center" }}>
            <ViewList sx={{ fontSize: 48, color: "text.secondary", mb: 1.5 }} />
            <Typography variant="h6" color="text.secondary" sx={{ mb: 0.5 }}>
              No templates yet
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Create your first template to get started
            </Typography>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={1.5}>
          {templates.map((template) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={template.id}>
              <Card
                sx={{
                  borderRadius: 2,
                  border: `1px solid ${theme.palette.divider}`,
                  bgcolor: "background.paper",
                  transition: "border-color 0.15s ease",
                  "&:hover": {
                    borderColor: alpha(theme.palette.primary.main, 0.3),
                  },
                }}
              >
                <CardContent sx={{ p: 2 }}>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.5 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                      <Box
                        sx={{
                          p: 1,
                          borderRadius: 1.5,
                          bgcolor: alpha(theme.palette.primary.main, 0.08),
                          color: theme.palette.primary.main,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Style sx={{ fontSize: 20 }} />
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {template.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ fontFamily: "monospace", fontSize: "0.7rem" }}>
                          {template.id.substring(0, 8)}...
                        </Typography>
                      </Box>
                    </Box>
                    <IconButton
                      size="small"
                      sx={{ color: "error.main" }}
                      onClick={() => {
                        setSelectedTemplate(template);
                        setDeleteDialogOpen(true);
                      }}
                    >
                      <Delete sx={{ fontSize: 18 }} />
                    </IconButton>
                  </Box>
                  <Box
                    sx={{
                      p: 1,
                      borderRadius: 1,
                      bgcolor: alpha(theme.palette.divider, 0.1),
                    }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      {Object.keys(template.schema || {}).length} schema keys
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog open={createDialogOpen} onClose={() => setCreateDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>Create Template</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1.5, display: "flex", flexDirection: "column", gap: 1.5 }}>
            <TextField
              label="Template Name"
              fullWidth
              size="small"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              placeholder="e.g., Blog Post, Product Page"
            />
            <TextField
              label="Schema (JSON)"
              multiline
              rows={4}
              fullWidth
              size="small"
              value={templateSchema}
              onChange={(e) => setTemplateSchema(e.target.value)}
              placeholder='{"allowed_blocks": ["text", "image"]}'
              sx={{ fontFamily: "monospace", "& .MuiInputBase-input": { fontFamily: "monospace", fontSize: "0.8125rem" } }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setCreateDialogOpen(false)} size="small">Cancel</Button>
          <Button
            variant="contained"
            onClick={handleCreate}
            disabled={!templateName || actionLoading}
            size="small"
          >
            Create
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>Delete Template</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ pt: 1 }}>
            Are you sure you want to delete <strong>{selectedTemplate?.name}</strong>? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDeleteDialogOpen(false)} size="small">Cancel</Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleDelete}
            disabled={actionLoading}
            size="small"
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}