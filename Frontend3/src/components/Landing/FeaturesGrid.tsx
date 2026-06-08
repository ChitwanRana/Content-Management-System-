import {
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
  Box,
} from "@mui/material";

import {
  DashboardCustomize,
  EditNote,
  PermMedia,
  Category,
  Notifications,
  Security,
  TrendingUp,
  Groups,
  Bolt,
} from "@mui/icons-material";

import { motion } from "framer-motion";

const features = [
  {
    title: "Visual Builder",
    description:
      "Create stunning content using our intuitive drag-and-drop interface with real-time preview.",
    icon: <DashboardCustomize />,
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    title: "Draft Workflow",
    description:
      "Save unlimited drafts, collaborate with team members, and publish when ready.",
    icon: <EditNote />,
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  },
  {
    title: "Media Library",
    description:
      "Centralized cloud storage for all your images, videos, and assets with smart organization.",
    icon: <PermMedia />,
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  },
  {
    title: "Categories & Tags",
    description:
      "Organize and filter content with powerful taxonomy management system.",
    icon: <Category />,
    gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  },
  {
    title: "Real-time Notifications",
    description:
      "Stay informed with instant updates about comments, likes, and team collaboration.",
    icon: <Notifications />,
    gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  },
  {
    title: "Role-Based Access",
    description:
      "Secure access management with granular permissions for authors, editors, and admins.",
    icon: <Security />,
    gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Track views, engagement metrics, and content performance in real-time.",
    icon: <TrendingUp />,
    gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
  },
  {
    title: "Team Collaboration",
    description:
      "Work together with your team on content creation with real-time collaboration.",
    icon: <Groups />,
    gradient: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)",
  },
  {
    title: "Lightning Fast",
    description:
      "Optimized performance ensures your content loads instantly for better user experience.",
    icon: <Bolt />,
    gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
  },
];

export default function FeaturesGrid() {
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
              Everything You Need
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
              sx={{ maxWidth: 600 }}
            >
              Powerful tools for modern content teams. Everything in one place.
            </Typography>
          </motion.div>
        </Stack>

        <Grid
          container
          spacing={3}
        >
          {features.map((feature, index) => (
            <Grid
              key={feature.title}
              size={{ xs: 12, md: 4 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.05,
                  duration: 0.4,
                }}
                viewport={{ once: true }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    borderRadius: 4,
                    height: "100%",
                    border: (theme) =>
                      `1px solid ${theme.palette.divider}`,
                    transition: "all 0.3s ease",
                    background: (theme) =>
                      theme.palette.mode === "dark"
                        ? "rgba(30, 41, 59, 0.5)"
                        : "rgba(255, 255, 255, 0.8)",
                    backdropFilter: "blur(10px)",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow:
                        "0 12px 24px -10px rgba(0, 0, 0, 0.15)",
                      borderColor: "primary.main",
                    },
                  }}
                >
                  <Stack spacing={2.5}>
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 3,
                        background: feature.gradient,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        fontSize: 28,
                        boxShadow:
                          "0 4px 14px rgba(0, 0, 0, 0.15)",
                      }}
                    >
                      {feature.icon}
                    </Box>

                    <Typography
                      variant="h5"
                      fontWeight={600}
                      sx={{ fontSize: "1.25rem" }}
                    >
                      {feature.title}
                    </Typography>

                    <Typography
                      color="text.secondary"
                      sx={{ lineHeight: 1.6 }}
                    >
                      {feature.description}
                    </Typography>
                  </Stack>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}