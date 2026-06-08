import {
  Box,
  Paper,
  Stack,
  Typography,
  useTheme,
  alpha,
  Avatar,
} from "@mui/material";

import { motion } from "framer-motion";
import {
  Image,
  VideoLibrary,
  Article,
  BarChart,
  Notifications,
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
            p: { xs: 2, md: 3 },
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
            minWidth: { xs: 300, md: 400 },
            maxWidth: { xs: 350, md: 480 },
          }}
        >
          <Stack spacing={2}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 1,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Avatar
                  sx={{
                    width: 32,
                    height: 32,
                    background: theme.customGradients.primary,
                    fontSize: "0.875rem",
                  }}
                >
                  A
                </Avatar>
                <Box>
                  <Typography
                    variant="subtitle2"
                    fontWeight={700}
                    sx={{ fontSize: "0.875rem" }}
                  >
                    Alex Johnson
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={(theme) => ({
                      color: theme.palette.text.secondary,
                      fontSize: "0.75rem",
                    })}
                  >
                    Content Creator
                  </Typography>
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  gap: 0.5,
                }}
              >
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    borderRadius: 1,
                    bgcolor: alpha(theme.palette.error.main, 0.8),
                  }}
                />
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    borderRadius: 1,
                    bgcolor: alpha(theme.palette.warning.main, 0.8),
                  }}
                />
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    borderRadius: 1,
                    bgcolor: alpha(theme.palette.success.main, 0.8),
                  }}
                />
              </Box>
            </Box>

            <Typography
              variant="h6"
              fontWeight={800}
              sx={{
                fontSize: { xs: "1.1rem", md: "1.25rem" },
                background: theme.customGradients.primary,
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Create New Content
            </Typography>

            <Box
              sx={{
                display: "flex",
                gap: 2,
                mb: 2,
              }}
            >
              {[
                { label: "Posts", count: "28" },
                { label: "Drafts", count: "5" },
                { label: "Published", count: "23" },
              ].map((stat) => (
                <Box key={stat.label} sx={{ flex: 1 }}>
                  <Typography
                    sx={(theme) => ({
                      fontSize: "0.7rem",
                      color: theme.palette.text.secondary,
                    })}
                  >
                    {stat.label}
                  </Typography>
                  <Typography
                    variant="h6"
                    fontWeight={700}
                    sx={{ fontSize: "1.5rem" }}
                  >
                    {stat.count}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Typography
              sx={(theme) => ({
                fontSize: "0.75rem",
                mb: 1,
                fontWeight: 600,
                color: theme.palette.text.secondary,
              })}
            >
              CONTENT BLOCKS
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
                        width: 32,
                        height: 32,
                        borderRadius: 1.5,
                        background: alpha(theme.palette.primary.main, 0.1),
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "primary.main",
                      }}
                    >
                      {block.icon}
                    </Box>
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      sx={{ fontSize: "0.875rem" }}
                    >
                      {block.label}
                    </Typography>
                  </Box>
                </motion.div>
              ))}
            </Stack>

            <Box sx={{ pt: 2, display: "flex", gap: 1.5 }}>
              <Box
                sx={{
                  flex: 1,
                  py: 1,
                  px: 2,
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
                  },
                }}
              >
                Save Draft
              </Box>
              <Box
                sx={{
                  flex: 1,
                  py: 1,
                  px: 2,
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
                    transform: "translateY(-2px)",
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
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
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
            maxWidth: 200,
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: 1,
                background: alpha(theme.palette.success.main, 0.1),
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <BarChart color="success" fontSize="small" />
            </Box>
            <Box>
              <Typography
                variant="caption"
                sx={(theme) => ({ color: theme.palette.text.secondary })}
              >
                Views Today
              </Typography>
              <Typography
                variant="h6"
                fontWeight={700}
                sx={{ fontSize: "1rem" }}
              >
                +2,847
              </Typography>
            </Box>
          </Box>
        </Paper>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        style={{
          position: "absolute",
          bottom: 40,
          right: -20,
        }}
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
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
            <Notifications color="primary" fontSize="small" />
            <Box>
              <Typography
                variant="caption"
                sx={(theme) => ({ color: theme.palette.text.secondary })}
              >
                Notifications
              </Typography>
              <Typography variant="body2" fontWeight={700}>
                12 new
              </Typography>
            </Box>
          </Box>
        </Paper>
      </motion.div>
    </motion.div>
  );
}