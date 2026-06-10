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
        background:
          theme.palette.mode === "dark"
            ? "linear-gradient(180deg, #0a0f1c 0%, #111827 100%)"
            : "linear-gradient(180deg, #fafbfc 0%, #eef2ff 50%, #faf5ff 100%)",
      }}
    >
      {/* BACKGROUND GRADIENT GLOW */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 20% 30%, ${alpha(
            theme.palette.primary.main,
            0.1
          )} 0%, transparent 50%),
                       radial-gradient(circle at 80% 70%, ${alpha(
                         theme.palette.secondary.main,
                         0.1
                       )} 0%, transparent 50%),
                       radial-gradient(circle at 50% 50%, ${alpha(
                         "#06b6d4",
                         0.05
                       )} 0%, transparent 40%)`,
        }}
      />

      {/* FLOATING BLOBS */}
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
            filter: "blur(10px)",
            "@keyframes pulse": {
              "0%, 100%": { transform: "scale(1)", opacity: 0.3 },
              "50%": { transform: "scale(1.1)", opacity: 0.6 },
            },
          }}
        />
      ))}

      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
        <Box sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 10, md: 14 } }}>
          <Grid container spacing={6} alignItems="center">
            
            {/* LEFT SIDE */}
            <Grid size={{ xs: 12, lg: 6 }}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <Stack spacing={4}>
                  
                  {/* BADGE */}
                  <Box>
                    <Box
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 1,
                        px: 2,
                        py: 1,
                        borderRadius: 100,
                        background: alpha(theme.palette.primary.main, 0.1),
                        border: `1px solid ${alpha(
                          theme.palette.primary.main,
                          0.2
                        )}`,
                        mb: 3,
                      }}
                    >
                      <AutoAwesome sx={{ fontSize: 18 }} />
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 600,
                          background: theme.customGradients.primary,
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                      >
                        New: Advanced Editor Released
                      </Typography>
                    </Box>

                    {/* HEADING */}
                    <Typography
                      variant="h1"
                      sx={{
                        fontSize: { xs: "2.5rem", md: "3.5rem", lg: "4.5rem" },
                        fontWeight: 900,
                        lineHeight: 1.05,
                        letterSpacing: "-0.03em",
                        mb: 2.5,
                        background:
                          theme.palette.mode === "dark"
                            ? "linear-gradient(135deg, #818cf8 0%, #a78bfa 50%, #c4b5fd 100%)"
                            : "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #2563eb 100%)",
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
                        {/* FIXED HIGHLIGHT */}
                        <Box
                          component="span"
                          sx={{
                            position: "absolute",
                            inset: 0,
                            background: alpha(
                              theme.palette.primary.main,
                              0.25
                            ),
                            transform: "translateY(60%)",
                            height: "35%",
                            borderRadius: 1,
                          }}
                        />
                        <Box
                          component="span"
                          sx={{ position: "relative", zIndex: 1 }}
                        >
                          Inspires
                        </Box>
                      </Box>
                    </Typography>
                  </Box>

                  {/* DESCRIPTION */}
                  <Typography
                    sx={{
                      maxWidth: 560,
                      lineHeight: 1.8,
                      fontSize: { xs: "1rem", md: "1.125rem" },
                      color: "text.secondary",
                    }}
                  >
                    Transform your ideas into stunning content with our intuitive
                    drag-and-drop editor. Manage media, collaborate with teams,
                    and publish seamlessly.
                  </Typography>

                  {/* BUTTONS */}
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                    sx={{ mt: 3 }}
                  >
                    <Button
                      size="large"
                      variant="contained"
                      onClick={() => navigate("/auth/register")}
                      endIcon={<RocketLaunch />}
                      sx={{
                        px: 4,
                        py: 1.5,
                        fontWeight: 700,
                        background: theme.customGradients.primary,
                        boxShadow: `0 10px 30px ${alpha(
                          theme.palette.primary.main,
                          0.3
                        )}`,
                        "&:hover": {
                          transform: "translateY(-2px)",
                        },
                      }}
                    >
                      Get Started Free
                    </Button>

                    <Button
                      size="large"
                      variant="outlined"
                      onClick={() => navigate("/auth/login")}
                      endIcon={<PlayArrow />}
                      sx={{
                        px: 4,
                        py: 1.5,
                        fontWeight: 600,
                        borderWidth: 2,
                      }}
                    >
                      View Demo
                    </Button>
                  </Stack>

                  {/* STATS */}
                  <Stack direction="row" spacing={4} sx={{ mt: 3 }}>
                    {[
                      { value: "50K+", label: "Active Users" },
                      { value: "99.9%", label: "Uptime" },
                      { value: "5/5", label: "Rating" },
                    ].map((stat) => (
                      <Box key={stat.label}>
                        <Typography
                          sx={{
                            fontSize: "1.75rem",
                            fontWeight: 900,
                            background: theme.customGradients.primary,
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                          }}
                        >
                          {stat.value}
                        </Typography>
                        <Typography fontSize="0.85rem" color="text.secondary">
                          {stat.label}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Stack>
              </motion.div>
            </Grid>

            {/* RIGHT SIDE */}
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
                      inset: -20,
                      background: theme.customGradients.primary,
                      opacity: 0.15,
                      borderRadius: 6,
                      filter: "blur(25px)",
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