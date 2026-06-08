import {
  Box,
  Paper,
  Stack,
  Typography,
  useTheme,
  alpha,
  Avatar,
  LinearProgress,
} from "@mui/material";

import { motion } from "framer-motion";
import {
  Image,
  VideoLibrary,
  Article,
  TrendingUp,
  Schedule,
} from "@mui/icons-material";

const mockBlocks = [
  { type: "hero", label: "Hero Banner", icon: <Article /> },
  { type: "text", label: "Text Block", icon: <Article /> },
  { type: "image", label: "Image Gallery", icon: <Image /> },
  { type: "video", label: "Video Player", icon: <VideoLibrary /> },
];

export default function DashboardMockup() {
  const theme = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Paper
          elevation={theme.palette.mode === "dark" ? 24 : 12}
          sx={{
            p: { xs: 2.5, md: 3.5 },
            borderRadius: 4,
            background: theme.palette.mode === "dark"
              ? alpha("#111827", 0.95)
              : alpha("#fff", 0.98),
            border: `1px solid ${alpha(
              theme.palette.mode === "dark" ? "#fff" : "#000",
              0.08
            )}`,
            backdropFilter: "blur(20px)",
            overflow: "hidden",
            minWidth: { xs: 320, md: 450 },
            maxWidth: { xs: 360, md: 500 },
          }}
        >
          <Stack spacing={2.5}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                pb: 2,
                borderBottom: `1px solid ${alpha(
                  theme.palette.mode === "dark" ? "#fff" : "#000",
                  0.08
                )}`,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Avatar
                  sx={{
                    width: 48,
                    height: 48,
                    background: theme.customGradients.primary,
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
                  }}
                >
                  AJ
                </Avatar>
                <Box>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "1rem",
                      lineHeight: 1.2,
                    }}
                  >
                    Alex Johnson
                  </Typography>
                  <Typography
                    sx={(t) => ({
                      color: t.palette.text.secondary,
                      fontSize: "0.8rem",
                    })}
                  >
                    Content Creator
                  </Typography>
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: 0.5,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <TrendingUp sx={{ fontSize: 16, color: "success.main" }} />
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "1.1rem",
                      background: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    +2,847
                  </Typography>
                </Box>
                <Typography
                  sx={{ fontSize: "0.7rem", color: "text.secondary" }}
                >
                  views today
                </Typography>
              </Box>
            </Box>

            <Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                <Typography
                  sx={{
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    background: theme.customGradients.primary,
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Create New Content
                </Typography>
                <Typography
                  sx={{ fontSize: "0.75rem", color: "text.secondary" }}
                >
                  Draft: 2 saved
                </Typography>
              </Box>

              <Typography
                sx={(t) => ({
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  color: t.palette.text.secondary,
                  mb: 1,
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                })}
              >
                Content Blocks
              </Typography>

              <Stack spacing={1}>
                {mockBlocks.map((block, index) => (
                  <motion.div
                    key={block.type}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <Box
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        border: `2px dashed ${alpha(
                          theme.palette.mode === "dark" ? "#fff" : "#000",
                          0.12
                        )}`,
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        background: alpha(theme.palette.primary.main, 0.02),
                        "&:hover": {
                          background: alpha(theme.palette.primary.main, 0.08),
                          borderColor: alpha(theme.palette.primary.main, 0.3),
                          transform: "translateX(4px)",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          width: 36,
                          height: 36,
                          borderRadius: 2,
                          background: alpha(theme.palette.primary.main, 0.1),
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "primary.main",
                        }}
                      >
                        {block.icon}
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          sx={{ fontWeight: 600, fontSize: "0.875rem" }}
                        >
                          {block.label}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "0.7rem",
                            color: "text.secondary",
                          }}
                        >
                          Drag to add
                        </Typography>
                      </Box>
                    </Box>
                  </motion.div>
                ))}
              </Stack>
            </Box>

            <Box sx={{ pt: 2 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 1,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Schedule sx={{ fontSize: 14, color: "text.secondary" }} />
                  <Typography sx={{ fontSize: "0.75rem", color: "text.secondary" }}>
                    Content Progress
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "0.75rem", fontWeight: 600 }}>
                  75%
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={75}
                sx={{
                  height: 6,
                  borderRadius: 3,
                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                  "& .MuiLinearProgress-bar": {
                    background: theme.customGradients.primary,
                    borderRadius: 3,
                  },
                }}
              />
            </Box>

            <Box sx={{ display: "flex", gap: 1.5, pt: 1 }}>
              <Box
                sx={{
                  flex: 1,
                  py: 1.25,
                  px: 2.5,
                  borderRadius: 2,
                  background: alpha(theme.palette.primary.main, 0.1),
                  color: "primary.main",
                  textAlign: "center",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    background: alpha(theme.palette.primary.main, 0.15),
                    transform: "translateY(-1px)",
                  },
                }}
              >
                Save Draft
              </Box>
              <Box
                sx={{
                  flex: 1,
                  py: 1.25,
                  px: 2.5,
                  borderRadius: 2,
                  background: theme.customGradients.primary,
                  color: "#fff",
                  textAlign: "center",
                  fontWeight: 700,
                  fontSize: "0.875rem",
                  cursor: "pointer",
                  boxShadow: `0 4px 12px ${alpha(
                    theme.palette.primary.main,
                    0.25
                  )}`,
                  transition: "all 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-1px)",
                    boxShadow: `0 6px 16px ${alpha(
                      theme.palette.primary.main,
                      0.3
                    )}`,
                  },
                }}
              >
                Publish
              </Box>
            </Box>
          </Stack>
        </Paper>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        style={{ marginTop: -60, marginLeft: -20 }}
      >
        <Paper
          elevation={theme.palette.mode === "dark" ? 20 : 12}
          sx={{
            p: 2,
            borderRadius: 3,
            background: theme.palette.mode === "dark"
              ? alpha("#111827", 0.95)
              : alpha("#fff", 0.98),
            border: `1px solid ${alpha(
              theme.palette.mode === "dark" ? "#fff" : "#000",
              0.08
            )}`,
            maxWidth: 220,
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "row", gap: 1.5 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                background: alpha(theme.palette.success.main, 0.1),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <TrendingUp sx={{ color: "success.main" }} fontSize="medium" />
            </Box>
            <Box>
              <Typography
                sx={(t) => ({
                  fontSize: "0.75rem",
                  color: t.palette.text.secondary,
                })}
              >
                Weekly Growth
              </Typography>
              <Typography
                sx={{
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  background: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                +156%
              </Typography>
            </Box>
          </Box>
        </Paper>
      </motion.div>
    </motion.div>
  );
}