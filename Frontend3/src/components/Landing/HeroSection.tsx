import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
  useTheme,
  Chip,
} from "@mui/material";

import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";

import DashboardMockup from "./DashboardMockup";

import {
  AutoAwesome,
  Campaign,
  Speed,
} from "@mui/icons-material";

export default function HeroSection() {
  const navigate = useNavigate();

  const theme = useTheme();

  const features = [
    {
      icon: <Speed />,
      text: "Lightning Fast",
    },
    {
      icon: <AutoAwesome />,
      text: "Visual Builder",
    },
    {
      icon: <Campaign />,
      text: "Publish Anywhere",
    },
  ];

  return (
    <Box
      sx={{
        background: theme.customGradients.hero,
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "radial-gradient(circle at 20% 50%, rgba(37, 99, 235, 0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(96, 165, 250, 0.08) 0%, transparent 50%)",
          pointerEvents: "none",
        }}
      />

      <Container
        maxWidth="xl"
        sx={{ position: "relative", zIndex: 1 }}
      >
        <Grid
          container
          spacing={8}
          alignItems="center"
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Stack spacing={3}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  <Chip
                    label="✨ New: AI-Powered Content Suggestions"
                    sx={{
                      background:
                        "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                      color: "white",
                      fontWeight: 600,
                      px: 2,
                      py: 2.5,
                      mb: 2,
                    }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  <Typography
                    variant="h1"
                    fontWeight={800}
                    sx={{
                      fontSize: {
                        xs: "2.5rem",
                        md: "3.5rem",
                        lg: "4rem",
                      },
                      lineHeight: 1.1,
                      background:
                        "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      mb: 2,
                    }}
                  >
                    Build, Manage &
                    Publish Content
                    Like Never Before
                  </Typography>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  <Typography
                    variant="h5"
                    color="text.secondary"
                    sx={{
                      fontSize: { xs: "1.1rem", md: "1.3rem" },
                      lineHeight: 1.6,
                      mb: 3,
                    }}
                  >
                    A professional content management system built for
                    modern authors and publishing teams. Create stunning
                    content with our drag-and-drop builder.
                  </Typography>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ mb: 3 }}
                  >
                    {features.map((feature) => (
                      <Chip
                        key={feature.text}
                        icon={feature.icon}
                        label={feature.text}
                        variant="outlined"
                        sx={{
                          borderRadius: 2,
                          fontWeight: 500,
                        }}
                      />
                    ))}
                  </Stack>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  <Stack
                    direction="row"
                    spacing={2}
                  >
                    <Button
                      size="large"
                      variant="contained"
                      onClick={() =>
                        navigate("/auth/register")
                      }
                      sx={{
                        px: 4,
                        py: 1.5,
                        fontSize: "1.1rem",
                        fontWeight: 600,
                        background:
                          "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                        boxShadow:
                          "0 4px 14px 0 rgba(37, 99, 235, 0.39)",
                        "&:hover": {
                          background:
                            "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
                          transform: "translateY(-2px)",
                          boxShadow:
                            "0 6px 20px 0 rgba(37, 99, 235, 0.5)",
                        },
                        transition: "all 0.3s ease",
                      }}
                    >
                      Get Started Free
                    </Button>

                    <Button
                      size="large"
                      variant="outlined"
                      onClick={() =>
                        navigate("/auth/login")
                      }
                      sx={{
                        px: 4,
                        py: 1.5,
                        fontSize: "1.1rem",
                        fontWeight: 600,
                        borderWidth: 2,
                        "&:hover": {
                          borderWidth: 2,
                          transform: "translateY(-2px)",
                        },
                        transition: "all 0.3s ease",
                      }}
                    >
                      Sign In
                    </Button>
                  </Stack>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                >
                  <Stack
                    direction="row"
                    spacing={4}
                    sx={{ mt: 2 }}
                  >
                    <Box>
                      <Typography
                        variant="h4"
                        fontWeight={700}
                        color="primary"
                      >
                        10K+
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                      >
                        Active Users
                      </Typography>
                    </Box>

                    <Box>
                      <Typography
                        variant="h4"
                        fontWeight={700}
                        color="primary"
                      >
                        50K+
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                      >
                        Posts Published
                      </Typography>
                    </Box>

                    <Box>
                      <Typography
                        variant="h4"
                        fontWeight={700}
                        color="primary"
                      >
                        4.9
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                      >
                        User Rating
                      </Typography>
                    </Box>
                  </Stack>
                </motion.div>
              </Stack>
            </motion.div>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: 0,
              }}
              transition={{
                delay: 0.4,
                duration: 0.8,
                type: "spring",
              }}
            >
              <DashboardMockup />
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}