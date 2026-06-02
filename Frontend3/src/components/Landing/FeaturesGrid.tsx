import {
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import {
  DashboardCustomize,
  EditNote,
  PermMedia,
  Category,
  Notifications,
  Security,
} from "@mui/icons-material";

import { motion } from "framer-motion";

const features = [
  {
    title: "Visual Builder",
    description:
      "Create content using drag-and-drop blocks and layouts.",
    icon: <DashboardCustomize fontSize="large" />,
  },
  {
    title: "Draft Workflow",
    description:
      "Save drafts, continue editing and publish when ready.",
    icon: <EditNote fontSize="large" />,
  },
  {
    title: "Media Library",
    description:
      "Centralized storage for images, videos and assets.",
    icon: <PermMedia fontSize="large" />,
  },
  {
    title: "Categories & Tags",
    description:
      "Organize content with categories and tags.",
    icon: <Category fontSize="large" />,
  },
  {
    title: "Notifications",
    description:
      "Stay informed with real-time notifications.",
    icon: <Notifications fontSize="large" />,
  },
  {
    title: "Role Based Access",
    description:
      "Secure access management for authors and admins.",
    icon: <Security fontSize="large" />,
  },
];

export default function FeaturesGrid() {
  return (
    <Container
      maxWidth="xl"
      sx={{ py: 12 }}
    >
      <Stack
        spacing={2}
        alignItems="center"
        mb={8}
      >
        <Typography
          variant="h2"
          fontWeight={700}
          textAlign="center"
        >
          Everything You Need
        </Typography>

        <Typography
          variant="h6"
          color="text.secondary"
          textAlign="center"
        >
          Powerful tools for modern content teams.
        </Typography>
      </Stack>

      <Grid
        container
        spacing={4}
      >
        {features.map(
          (feature, index) => (
            <Grid
              key={feature.title}
              size={{
                xs: 12,
                md: 4,
              }}
            >
              <motion.div
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay:
                    index * 0.1,
                }}
                viewport={{
                  once: true,
                }}
              >
                <Paper
                  elevation={4}
                  sx={{
                    p: 4,
                    borderRadius: 6,
                    height: "100%",
                  }}
                >
                  <Stack spacing={2}>
                    {feature.icon}

                    <Typography
                      variant="h5"
                      fontWeight={600}
                    >
                      {feature.title}
                    </Typography>

                    <Typography color="text.secondary">
                      {
                        feature.description
                      }
                    </Typography>
                  </Stack>
                </Paper>
              </motion.div>
            </Grid>
          )
        )}
      </Grid>
    </Container>
  );
}