import {
  Box,
  Typography,
  Button,
  alpha,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Add,
  Article,
  Drafts,
} from "@mui/icons-material";
import TemplateSelectionDialog from "../../components/cms/template/TemplateSelectionDialog";
import type { Template } from "../../types/cms.types";

export default function WorkspacePage() {
  const navigate = useNavigate();
  const theme = useTheme();

  const [openTemplateDialog, setOpenTemplateDialog] = useState(false);

  const handleTemplateSelect = (template: Template) => {
    sessionStorage.setItem("selectedTemplate", JSON.stringify(template));
    setOpenTemplateDialog(false);
    navigate("/app/workspace/editor");
  };

  return (
    <Box>
      <TemplateSelectionDialog
        open={openTemplateDialog}
        onClose={() => setOpenTemplateDialog(false)}
        onSelect={handleTemplateSelect}
      />

      {/* Hero Welcome */}
      <Box
        sx={{
          p: 4,
          borderRadius: 2,
          border: `1px solid ${theme.palette.divider}`,
          bgcolor: "background.paper",
          textAlign: "center",
          mb: 3,
        }}
      >
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            bgcolor: alpha("#2563eb", 0.08),
            color: theme.palette.primary.main,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
            mb: 2,
          }}
        >
          <Article sx={{ fontSize: 28 }} />
        </Box>

        <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
          Your Workspace
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 480, mx: "auto", mb: 3 }}>
          Create, edit and publish content using our flexible templates. Start your next great piece today.
        </Typography>

        <Button
          variant="contained"
          size="small"
          startIcon={<Add sx={{ fontSize: 18 }} />}
          onClick={() => setOpenTemplateDialog(true)}
        >
          Create New Post
        </Button>
      </Box>

      {/* Quick Links */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 1.5,
        }}
      >
        {[
          {
            label: "My Content",
            desc: "View all published posts",
            path: "/app/my-content",
            icon: Article,
          },
          {
            label: "My Drafts",
            desc: "Continue editing drafts",
            path: "/app/drafts",
            icon: Drafts,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Box
              key={item.path}
              onClick={() => navigate(item.path)}
              sx={{
                p: 2,
                borderRadius: 2,
                border: `1px solid ${theme.palette.divider}`,
                bgcolor: "background.paper",
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                cursor: "pointer",
                transition: "border-color 0.15s ease",
                "&:hover": {
                  borderColor: alpha("#2563eb", 0.3),
                },
              }}
            >
              <Box
                sx={{
                  p: 1,
                  borderRadius: 1.5,
                  bgcolor: alpha("#2563eb", 0.08),
                  color: theme.palette.primary.main,
                  display: "flex",
                }}
              >
                <Icon sx={{ fontSize: 20 }} />
              </Box>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  {item.label}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {item.desc}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}