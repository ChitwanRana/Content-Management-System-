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
  ArrowForward,
  AutoAwesome,
  RocketLaunch,
  CheckCircle,
} from "@mui/icons-material";
import DashboardMockup from "./DashboardMockup";
import Logo from "../ui/Logo";

const highlights = [
  "Visual drag-and-drop editor",
  "AI-powered content insights",
  "Real-time team notifications",
  "Enterprise-grade security",
];

export default function HeroSection() {
  const navigate = useNavigate();
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        minHeight: { md: "92vh" },
        display: "flex",
        alignItems: "center",
        background: isDark ? theme.customGradients.hero : theme.customGradients.heroLight,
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

      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
        <Grid
          container
          spacing={{ xs: 6, lg: 4 }}
          alignItems="center"
          direction={{ xs: "column-reverse", lg: "row" }}
        >
          {/* Copy — left on desktop, below mockup on mobile */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <Stack spacing={3.5}>
                <Box sx={{ display: { xs: "flex", lg: "none" }, justifyContent: "center" }}>
                  <Logo size={36} />
                </Box>

                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 1,
                    px: 2,
                    py: 0.75,
                    borderRadius: 100,
                    width: "fit-content",
                    bgcolor: alpha(theme.palette.primary.main, 0.12),
                    border: `1px solid ${alpha(theme.palette.primary.main, 0.25)}`,
                  }}
                >
                  <AutoAwesome sx={{ fontSize: 16, color: "primary.main" }} />
                  <Typography variant="caption" fontWeight={700} color="primary.main">
                    AI-POWERED CMS · NOW LIVE
                  </Typography>
                </Box>

                {/* Headline — solid text so every word is readable */}
                <Box>
                  <Typography
                    component="h1"
                    sx={{
                      fontSize: { xs: "2.75rem", sm: "3.25rem", lg: "3.75rem" },
                      fontWeight: 900,
                      lineHeight: 1.08,
                      letterSpacing: "-0.035em",
                      color: "text.primary",
                    }}
                  >
                    Build content
                    <br />
                    that{" "}
                    <Box
                      component="span"
                      sx={{
                        color: theme.palette.primary.main,
                        position: "relative",
                        display: "inline-block",
                        "&::after": {
                          content: '""',
                          position: "absolute",
                          left: 0,
                          right: 0,
                          bottom: 4,
                          height: 12,
                          bgcolor: alpha(theme.palette.primary.main, 0.2),
                          borderRadius: 1,
                          zIndex: -1,
                        },
                      }}
                    >
                      inspires
                    </Box>
                  </Typography>
                </Box>

                <Typography
                  sx={{
                    maxWidth: 520,
                    lineHeight: 1.8,
                    fontSize: { xs: "1rem", md: "1.125rem" },
                    color: "text.secondary",
                  }}
                >
                  The modern content platform for teams who publish fast. Create with
                  a visual editor, manage media in the cloud, and reach your audience
                  with AI-assisted workflows.
                </Typography>

                <Stack spacing={1.25}>
                  {highlights.map((item) => (
                    <Box key={item} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <CheckCircle sx={{ fontSize: 18, color: "success.main" }} />
                      <Typography variant="body2" color="text.secondary">
                        {item}
                      </Typography>
                    </Box>
                  ))}
                </Stack>

                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <Button
                    size="large"
                    variant="contained"
                    onClick={() => navigate("/auth/register")}
                    endIcon={<RocketLaunch />}
                    sx={{ px: 4, py: 1.5, borderRadius: 3, fontWeight: 700 }}
                  >
                    Start for Free
                  </Button>
                  <Button
                    size="large"
                    variant="outlined"
                    onClick={() => navigate("/auth/login")}
                    endIcon={<ArrowForward />}
                    sx={{ px: 4, py: 1.5, borderRadius: 3, fontWeight: 600 }}
                  >
                    Sign In
                  </Button>
                </Stack>

                <Stack direction="row" spacing={4} flexWrap="wrap" useFlexGap>
                  {[
                    { value: "50K+", label: "Posts published" },
                    { value: "99.9%", label: "Uptime SLA" },
                    { value: "4.9★", label: "User rating" },
                  ].map((stat) => (
                    <Box key={stat.label}>
                      <Typography variant="h5" fontWeight={800} color="primary.main">
                        {stat.value}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {stat.label}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Stack>
            </motion.div>
          </Grid>

          {/* Mockup — right on desktop, top on mobile */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <Box
                sx={{
                  position: "relative",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    inset: -24,
                    background: theme.customGradients.primary,
                    opacity: 0.12,
                    borderRadius: 6,
                    filter: "blur(40px)",
                    zIndex: 0,
                  },
                }}
              >
                <DashboardMockup />
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
