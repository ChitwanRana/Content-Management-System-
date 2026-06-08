import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
  useTheme,
  alpha,
} from "@mui/material";

import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";
import {
  PlayArrow,
  AutoAwesome,
  RocketLaunch,
} from "@mui/icons-material";

import DashboardMockup from "./DashboardMockup";

export default function HeroSection() {
  const navigate = useNavigate();
  const theme = useTheme();

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        background: theme.palette.mode === "dark"
          ? "linear-gradient(180deg, #0a0f1c 0%, #111827 100%)"
          : "linear-gradient(180deg, #fafbfc 0%, #eef2ff 50%, #faf5ff 100%)",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `radial-gradient(circle at 20% 30%, ${alpha(theme.palette.primary.main, 0.1)} 0%, transparent 50%),
                       radial-gradient(circle at 80% 70%, ${alpha(theme.palette.secondary.main, 0.1)} 0%, transparent 50%),
                       radial-gradient(circle at 50% 50%, ${alpha("#06b6d4", 0.05)} 0%, transparent 40%)`,
        }}
      />

      {[...Array(3)].map((_, i) => (
        <Box
          key={i}
          sx={{
            position: "absolute",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: alpha(theme.palette.primary.main, 0.03),
            top: `${20 + i * 30}%`,
            left: `${10 + i * 30}%`,
            animation: `pulse ${8 + i * 2}s ease-in-out infinite`,
            animationDelay: `${i * 2}s`,
            "@keyframes pulse": {
              "0%, 100%": {
                transform: "scale(1)",
                opacity: 0.3,
              },
              "50%": {
                transform: "scale(1.1)",
                opacity: 0.6,
              },
            },
          }}
        />
      ))}

      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
        <Box sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 12 } }}>
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, lg: 6 }}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <Stack spacing={4}>
                  <Box>
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <Box
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 1,
                          px: 2,
                          py: 1,
                          borderRadius: 100,
                          background: alpha(theme.palette.primary.main, 0.1),
                          border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                          mb: 3,
                        }}
                      >
                        <AutoAwesome
                          sx={{
                            fontSize: 18,
                            color: "primary.main",
                          }}
                        />
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 600,
                            background: theme.customGradients.primary,
                            backgroundClip: "text",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                          }}
                        >
                          New: Advanced Editor Released
                        </Typography>
                      </Box>
                    </motion.div>

                    <Typography
                      variant="h1"
                      sx={{
                        fontSize: { xs: "2.5rem", md: "3.5rem", lg: "4.5rem" },
                        fontWeight: 900,
                        lineHeight: 1.1,
                        mb: 3,
                        background: theme.palette.mode === "dark"
                          ? "linear-gradient(135deg, #818cf8 0%, #a78bfa 50%, #c4b5fd 100%)"
                          : "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #2563eb 100%)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      Build Content
                      <br />
                      That{" "}
                      <Box
                        component="span"
                        sx={{
                          position: "relative",
                          display: "inline-block",
                        }}
                      >
                        Inspires
                        <Box
                          component="span"
                          sx={{
                            position: "absolute",
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: "20%",
                            background: alpha(theme.palette.primary.main, 0.2),
                            borderRadius: "4px",
                            transform: "translateY(20%)",
                            zIndex: -1,
                          }}
                        />
                      </Box>
                    </Typography>
                  </Box>

                  <Typography
                    variant="h5"
                    color="text.secondary"
                    sx={{
                      maxWidth: 600,
                      lineHeight: 1.7,
                      fontSize: { xs: "1.1rem", md: "1.25rem" },
                    }}
                  >
                    Transform your ideas into stunning content with our 
                    intuitive drag-and-drop editor. Manage media, collaborate 
                    with teams, and publish seamlessly.
                  </Typography>

                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                    sx={{ mt: 2 }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        size="large"
                        variant="contained"
                        onClick={() => navigate("/auth/register")}
                        endIcon={<RocketLaunch />}
                        sx={{
                          px: 4,
                          py: 1.5,
                          fontSize: "1rem",
                          fontWeight: 700,
                          background: theme.customGradients.primary,
                          backgroundSize: "200% 200%",
                          transition: "all 0.3s ease",
                          "&:hover": {
                            transform: "translateY(-2px)",
                            boxShadow: `0 12px 32px ${alpha(
                              theme.palette.primary.main,
                              0.4
                            )}`,
                            backgroundPosition: "100% 100%",
                          },
                        }}
                      >
                        Get Started Free
                      </Button>
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        size="large"
                        variant="outlined"
                        onClick={() => navigate("/auth/login")}
                        endIcon={<PlayArrow />}
                        sx={{
                          px: 4,
                          py: 1.5,
                          fontSize: "1rem",
                          fontWeight: 600,
                          borderWidth: 2,
                          "&:hover": {
                            borderWidth: 2,
                            background: alpha(theme.palette.primary.main, 0.05),
                          },
                        }}
                      >
                        View Demo
                      </Button>
                    </motion.div>
                  </Stack>

                  <Stack
                    direction="row"
                    spacing={3}
                    sx={{ mt: 3 }}
                  >
                    {[
                      { value: "50K+", label: "Active Users" },
                      { value: "99.9%", label: "Uptime" },
                      { value: "5/5", label: "User Rating" },
                    ].map((stat, i) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                      >
                        <Box>
                          <Typography
                            variant="h5"
                            fontWeight={800}
                            sx={{
                              background: theme.customGradients.primary,
                              backgroundClip: "text",
                              WebkitBackgroundClip: "text",
                              WebkitTextFillColor: "transparent",
                            }}
                          >
                            {stat.value}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                          >
                            {stat.label}
                          </Typography>
                        </Box>
                      </motion.div>
                    ))}
                  </Stack>
                </Stack>
              </motion.div>
            </Grid>

            <Grid size={{ xs: 12, lg: 6 }}>
              <motion.div
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Box
                  sx={{
                    position: "relative",
                    "&::before": {
                      content: '""',
                      position: "absolute",
                      top: -20,
                      left: -20,
                      right: 20,
                      bottom: 20,
                      background: theme.customGradients.primary,
                      opacity: 0.1,
                      borderRadius: 6,
                      zIndex: -1,
                    },
                  }}
                >
                  <DashboardMockup />
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}