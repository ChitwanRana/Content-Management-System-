import {
  Box,
  Paper,
  Typography,
  Button,
  Stack,
  Grid,
  Card,
  CardContent,
  CardActionArea,
  Chip,
} from "@mui/material";

import { useState } from "react";

import { useNavigate } from "react-router-dom";

import {
  Add as AddIcon,
  Edit as EditIcon,
  Publish as PublishIcon,
  Visibility as VisibilityIcon,
  TrendingUp as TrendingUpIcon,
} from "@mui/icons-material";

import TemplateSelectionDialog from "../../components/cms/template/TemplateSelectionDialog";

import type { Template } from "../../types/cms.types";

import { motion } from "framer-motion";

const quickActions = [
  {
    title: "Create New Post",
    description: "Start writing with our visual builder",
    icon: <AddIcon sx={{ fontSize: 32 }} />,
    color: "#3b82f6",
    action: "create",
  },
  {
    title: "Continue Draft",
    description: "Resume your unfinished work",
    icon: <EditIcon sx={{ fontSize: 32 }} />,
    color: "#10b981",
    action: "drafts",
  },
  {
    title: "My Content",
    description: "View all your published posts",
    icon: <PublishIcon sx={{ fontSize: 32 }} />,
    color: "#8b5cf6",
    action: "content",
  },
  {
    title: "Explore Feed",
    description: "Discover content from others",
    icon: <VisibilityIcon sx={{ fontSize: 32 }} />,
    color: "#f59e0b",
    action: "feed",
  },
];

const stats = [
  {
    label: "Total Posts",
    value: "12",
    change: "+3 this month",
    icon: <PublishIcon />,
  },
  {
    label: "Draft Posts",
    value: "5",
    change: "2 pending review",
    icon: <EditIcon />,
  },
  {
    label: "Total Views",
    value: "2.4K",
    change: "+18% this week",
    icon: <VisibilityIcon />,
  },
  {
    label: "Engagement",
    value: "89%",
    change: "Above average",
    icon: <TrendingUpIcon />,
  },
];

export default function WorkspacePage() {
  const navigate = useNavigate();

  const [openTemplateDialog, setOpenTemplateDialog] = useState(false);

  const handleTemplateSelect = (template: Template) => {
    sessionStorage.setItem("selectedTemplate", JSON.stringify(template));

    setOpenTemplateDialog(false);

    navigate("/app/workspace/editor");
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
      case "create":
        setOpenTemplateDialog(true);
        break;
      case "drafts":
        navigate("/app/drafts");
        break;
      case "content":
        navigate("/app/my-content");
        break;
      case "feed":
        navigate("/app/feed");
        break;
    }
  };

  return (
    <>
      <TemplateSelectionDialog
        open={openTemplateDialog}
        onClose={() => setOpenTemplateDialog(false)}
        onSelect={handleTemplateSelect}
      />

      <Box sx={{ p: { xs: 2, md: 4 } }}>
        <Stack spacing={4}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Box>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    Welcome back! 👋
                  </Typography>

                  <Typography variant="body1" color="text.secondary">
                    Ready to create amazing content? Start from where you left off
                    or begin something new.
                  </Typography>
            </Box>
          </motion.div>

          <Grid
            container
            spacing={3}
          >
            {stats.map((stat, index) => (
              <Grid
                key={stat.label}
                size={{ xs: 12, sm: 6, md: 3 }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      borderRadius: 3,
                      border: (theme) =>
                        `1px solid ${theme.palette.divider}`,
                      transition: "all 0.3s",
                      "&:hover": {
                        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                      },
                    }}
                  >
                    <Stack spacing={1}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                        }}
                      >
                        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                          {stat.label}
                        </Typography>

                        <Box
                          sx={{
                            width: 32,
                            height: 32,
                            borderRadius: 2,
                            background: (theme) =>
                              theme.palette.mode === "dark"
                                ? "rgba(59, 130, 246, 0.2)"
                                : "primary.main10",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "primary.main",
                          }}
                        >
                          {stat.icon}
                        </Box>
                      </Box>

                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        {stat.value}
                      </Typography>

                      <Chip
                        label={stat.change}
                        size="small"
                        sx={{
                          width: "fit-content",
                          height: 24,
                          fontSize: "0.75rem",
                          background: (theme) =>
                            theme.palette.mode === "dark"
                              ? "rgba(16, 185, 129, 0.2)"
                              : "primary.main10",
                          color: "primary.main",
                        }}
                      />
                    </Stack>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                Quick Actions
              </Typography>

              <Grid
                container
                spacing={3}
              >
                {quickActions.map((action, index) => (
                  <Grid
                    key={action.title}
                    size={{ xs: 12, sm: 6, md: 3 }}
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                    >
                      <Card
                        elevation={0}
                        sx={{
                          borderRadius: 3,
                          border: (theme) =>
                            `1px solid ${theme.palette.divider}`,
                          transition: "all 0.3s",
                          overflow: "visible",
                          "&:hover": {
                            transform: "translateY(-4px)",
                            boxShadow:
                              "0 8px 16px rgba(0,0,0,0.1)",
                            borderColor: action.color,
                          },
                        }}
                      >
                        <CardActionArea
                          onClick={() =>
                            handleQuickAction(action.action)
                          }
                          sx={{ p: 3 }}
                        >
                          <CardContent>
                            <Stack spacing={2}>
                              <Box
                                sx={{
                                  width: 64,
                                  height: 64,
                                  borderRadius: 3,
                                  background: `${action.color}15`,
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  color: action.color,
                                }}
                              >
                                {action.icon}
                              </Box>

                              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                {action.title}
                              </Typography>

                              <Typography variant="body2" color="text.secondary">
                                {action.description}
                              </Typography>
                            </Stack>
                          </CardContent>
                        </CardActionArea>
                      </Card>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Paper
              elevation={0}
              sx={{
                p: 4,
                borderRadius: 3,
                background: (theme) =>
                  theme.palette.mode === "dark"
                    ? "linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)"
                    : "linear-gradient(135deg, #eff6ff 0%, #f5f3ff 100%)",
                border: (theme) =>
                  `1px solid ${theme.palette.divider}`,
              }}
            >
              <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="center" justifyContent="space-between">
                <Box>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  Start Creating Today
                </Typography>

                <Typography variant="body1" color="text.secondary">
                  Use our powerful visual builder to create stunning
                  content with blocks and layouts.
                </Typography>
                </Box>

                <Button
                  variant="contained"
                  size="large"
                  startIcon={<AddIcon />}
                  onClick={() => setOpenTemplateDialog(true)}
                  sx={{
                    px: 4,
                    py: 1.5,
                    fontSize: "1rem",
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                  }}
                >
                  Create New Post
                </Button>
              </Stack>
            </Paper>
          </motion.div>
        </Stack>
      </Box>
    </>
  );
}