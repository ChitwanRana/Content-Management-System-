import {
  Box,
  Button,
  Container,
  Stack,
  Typography,
  useTheme,
  Paper,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import { motion } from "framer-motion";

import {
  RocketLaunch,
  AutoAwesome,
} from "@mui/icons-material";

export default function CTASection() {
  const navigate = useNavigate();

  const theme = useTheme();

  return (
    <Box
      sx={{
        py: 12,
        background: (theme) =>
          theme.palette.mode === "dark"
            ? "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)"
            : "linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)",
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Paper
            elevation={0}
            sx={{
              background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
              borderRadius: 6,
              p: { xs: 4, md: 8 },
              position: "relative",
              overflow: "hidden",
              border: "1px solid",
              borderColor: "primary.main",
              boxShadow: "0 20px 50px -12px rgba(37, 99, 235, 0.25)",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "50%",
                height: "100%",
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />

            <Stack
              spacing={4}
              alignItems="center"
              position="relative"
              zIndex={1}
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{
                  delay: 0.2,
                  type: "spring",
                }}
                viewport={{ once: true }}
              >
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <AutoAwesome
                    sx={{
                      fontSize: 40,
                      color: "white",
                    }}
                  />
                </Box>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
              >
                <Typography
                  variant="h3"
                  fontWeight={700}
                  textAlign="center"
                  sx={{ color: "white" }}
                >
                  Ready to Build Content Faster?
                </Typography>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
              >
                <Typography
                  variant="h6"
                  textAlign="center"
                  sx={{
                    color: "rgba(255,255,255,0.9)",
                    maxWidth: 600,
                  }}
                >
                  Join thousands of content creators using our platform.
                  Start creating beautiful, engaging content in minutes.
                </Typography>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
              >
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                >
                  <Button
                    size="large"
                    variant="contained"
                    startIcon={<RocketLaunch />}
                    onClick={() =>
                      navigate("/auth/register")
                    }
                    sx={{
                      px: 4,
                      py: 1.5,
                      fontSize: "1.1rem",
                      fontWeight: 600,
                      background: "white",
                      color: theme.palette.primary.main,
                      boxShadow:
                        "0 4px 14px rgba(0, 0, 0, 0.25)",
                      "&:hover": {
                        background: "rgba(255,255,255,0.9)",
                        transform: "translateY(-2px)",
                        boxShadow:
                          "0 6px 20px rgba(0, 0, 0, 0.3)",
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
                      color: "white",
                      borderColor: "white",
                      "&:hover": {
                        borderWidth: 2,
                        borderColor: "white",
                        background: "rgba(255,255,255,0.1)",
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
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                viewport={{ once: true }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    color: "rgba(255,255,255,0.8)",
                  }}
                >
                  ✓ No credit card required • ✓ Free tier available • ✓
                  Cancel anytime
                </Typography>
              </motion.div>
            </Stack>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
}