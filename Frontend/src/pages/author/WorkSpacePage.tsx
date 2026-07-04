import {
  Box,
  Typography,
  Button,
  alpha,
  useTheme,
  Card,
  CardContent,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Add,
  Article,
  Drafts,
  AutoAwesome,
  ArrowForward,
} from "@mui/icons-material";
import TemplateSelectionDialog from "../../components/cms/template/TemplateSelectionDialog";
import type { Template } from "../../types/cms.types";
import PageHeader from "../../components/ui/PageHeader";

export default function WorkspacePage() {
  const navigate = useNavigate();
  const theme = useTheme();
  const [openTemplateDialog, setOpenTemplateDialog] = useState(false);

  const handleTemplateSelect = (template: Template) => {
    sessionStorage.setItem("selectedTemplate", JSON.stringify(template));
    setOpenTemplateDialog(false);
    navigate("/app/workspace/editor");
  };

  const quickLinks = [
    {
      label: "My Content",
      desc: "View all published posts",
      path: "/app/my-content",
      icon: Article,
      color: theme.palette.primary.main,
    },
    {
      label: "My Drafts",
      desc: "Continue editing drafts",
      path: "/app/drafts",
      icon: Drafts,
      color: theme.palette.secondary.main,
    },
  ];

  return (
    <Box>
      <TemplateSelectionDialog
        open={openTemplateDialog}
        onClose={() => setOpenTemplateDialog(false)}
        onSelect={handleTemplateSelect}
      />

      <PageHeader
        title="Workspace"
        subtitle="Create, edit, and publish content using flexible templates"
        action={
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setOpenTemplateDialog(true)}
          >
            Create New Post
          </Button>
        }
      />

      {/* Hero card */}
      <Card
        sx={{
          mb: 4,
          borderRadius: 4,
          overflow: "hidden",
          position: "relative",
          background: theme.customGradients.card,
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: theme.customGradients.mesh,
            pointerEvents: "none",
          }}
        />
        <CardContent
          sx={{
            p: { xs: 4, md: 6 },
            textAlign: "center",
            position: "relative",
          }}
        >
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: 4,
              background: theme.customGradients.primary,
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 3,
              boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.35)}`,
            }}
          >
            <AutoAwesome sx={{ fontSize: 32 }} />
          </Box>

          <Typography
            variant="h4"
            sx={{ fontWeight: 800, letterSpacing: "-0.025em", mb: 1.5 }}
          >
            Start creating
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 480, mx: "auto", mb: 4, lineHeight: 1.7 }}
          >
            Choose a template and build your next great piece with our visual
            drag-and-drop editor.
          </Typography>

          <Button
            variant="contained"
            size="large"
            startIcon={<Add />}
            onClick={() => setOpenTemplateDialog(true)}
            sx={{ borderRadius: 3, px: 4 }}
          >
            Create New Post
          </Button>
        </CardContent>
      </Card>

      {/* Quick links */}
      <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2, fontWeight: 600 }}>
        Quick Access
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 2,
        }}
      >
        {quickLinks.map((item) => {
          const Icon = item.icon;
          return (
            <Card
              key={item.path}
              onClick={() => navigate(item.path)}
              sx={{
                cursor: "pointer",
                borderRadius: 3,
                transition: "all 0.25s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: theme.customShadows.cardHover,
                  borderColor: alpha(item.color, 0.4),
                },
              }}
            >
              <CardContent sx={{ p: 3, display: "flex", alignItems: "center", gap: 2 }}>
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 2.5,
                    bgcolor: alpha(item.color, 0.12),
                    color: item.color,
                    display: "flex",
                  }}
                >
                  <Icon sx={{ fontSize: 24 }} />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    {item.label}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.desc}
                  </Typography>
                </Box>
                <ArrowForward sx={{ fontSize: 18, color: "text.disabled" }} />
              </CardContent>
            </Card>
          );
        })}
      </Box>
    </Box>
  );
}
