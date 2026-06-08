import {
  Box,
  Container,
  Paper,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";

import {
  Edit as EditIcon,
  Save as SaveIcon,
  Visibility as VisibilityIcon,
  Publish as PublishIcon,
  ArrowForward,
} from "@mui/icons-material";

import { motion } from "framer-motion";

const steps = [
  {
    title: "Create Content",
    description:
      "Use our intuitive block editor with drag-and-drop functionality",
    icon: <EditIcon />,
    color: "#3b82f6",
  },
  {
    title: "Save Draft",
    description:
      "Auto-save your work and continue editing anytime",
    icon: <SaveIcon />,
    color: "#10b981",
  },
  {
    title: "Preview & Review",
    description:
      "Preview your content exactly how readers will see it",
    icon: <VisibilityIcon />,
    color: "#8b5cf6",
  },
  {
    title: "Publish",
    description:
      "One-click publish to share your content with the world",
    icon: <PublishIcon />,
    color: "#f59e0b",
  },
];

export default function WorkflowSection() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        py: 12,
        background: (theme) =>
          theme.palette.mode === "dark"
            ? "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)"
            : "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
      }}
    >
      <Container maxWidth="xl">
        <Stack
          spacing={2}
          alignItems="center"
          mb={6}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h2"
              fontWeight={700}
              textAlign="center"
              sx={{
                background:
                  "linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Simple Workflow
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Typography
              variant="h6"
              color="text.secondary"
              textAlign="center"
            >
              From idea to publication in 4 simple steps
            </Typography>
          </motion.div>
        </Stack>

        <Box sx={{ position: "relative" }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={3}
            justifyContent="center"
            alignItems={{ xs: "center", md: "stretch" }}
          >
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.4,
                }}
                viewport={{ once: true }}
                style={{ flex: 1, maxWidth: 280 }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    borderRadius: 4,
                    height: "100%",
                    border: (theme) =>
                      `1px solid ${theme.palette.divider}`,
                    background: (theme) =>
                      theme.palette.mode === "dark"
                        ? "rgba(30, 41, 59, 0.5)"
                        : "rgba(255, 255, 255, 0.8)",
                    backdropFilter: "blur(10px)",
                    transition: "all 0.3s ease",
                    position: "relative",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow:
                        "0 8px 24px -8px rgba(0, 0, 0, 0.15)",
                      borderColor: step.color,
                    },
                  }}
                >
                  <Stack spacing={2} alignItems="center">
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: "50%",
                        background: `linear-gradient(135deg, ${step.color} 0%, ${step.color}cc 100%)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        fontSize: 32,
                        boxShadow:
                          "0 4px 14px rgba(0, 0, 0, 0.15)",
                      }}
                    >
                      {step.icon}
                    </Box>

                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        background: `${step.color}20`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                        fontSize: "0.875rem",
                        color: step.color,
                      }}
                    >
                      {index + 1}
                    </Box>

                    <Typography
                      variant="h6"
                      fontWeight={600}
                      textAlign="center"
                    >
                      {step.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      textAlign="center"
                      sx={{ lineHeight: 1.6 }}
                    >
                      {step.description}
                    </Typography>
                  </Stack>

                  {index < steps.length - 1 && (
                    <Box
                      sx={{
                        display: {
                          xs: "none",
                          md: "flex",
                        },
                        position: "absolute",
                        right: -24,
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: theme.palette.divider,
                      }}
                    >
                      <ArrowForward />
                    </Box>
                  )}
                </Paper>
              </motion.div>
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}