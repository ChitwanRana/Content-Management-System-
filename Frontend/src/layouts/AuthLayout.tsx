import { Box, Paper, Typography, useTheme, alpha } from "@mui/material";

import { Outlet, useLocation } from "react-router-dom";

import { motion } from "framer-motion";

import ThemeToggle from "../theme/ThemeToggle";

const features = [
  {
    title: "Intuitive Content Creation",
    description: "Drag-and-drop editor with real-time preview",
    emoji: "✨",
  },
  {
    title: "Team Collaboration",
    description: "Work together with roles and permissions",
    emoji: "🤝",
  },
  {
    title: "Powerful Media Management",
    description: "Organize and optimize your assets seamlessly",
    emoji: "🎨",
  },
];

export default function AuthLayout() {
  const location = useLocation();

  const theme = useTheme();

  const isLoginPage = location.pathname === "/auth/login";

  const isRegisterPage = location.pathname === "/auth/register";

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        bgcolor: "background.default",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          flex: 1,
          display: { xs: "none", lg: "flex" },
          flexDirection: "column",
          position: "relative",
          background: theme.palette.mode === "dark" 
            ? "linear-gradient(135deg, #0a0f1c 0%, #1a237e 50%, #311b92 100%)"
            : "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #6b21a8 100%)",
          color: "white",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.1,
            background: `radial-gradient(circle at 20% 50%, ${alpha("#fff", 0.3)} 0%, transparent 50%),
                         radial-gradient(circle at 80% 80%, ${alpha("#fff", 0.3)} 0%, transparent 50%),
                         radial-gradient(circle at 40% 20%, ${alpha("#fff", 0.2)} 0%, transparent 40%)`,
          }}
        />
        
        <Box
          sx={{
            position: "absolute",
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: alpha("#fff", 0.05),
            top: "20%",
            left: "10%",
            animation: "pulse 10s ease-in-out infinite",
          }}
        />
        
        <Box
          sx={{
            position: "absolute",
            width: 200,
            height: 200,
            borderRadius: "50%",
            background: alpha("#fff", 0.05),
            top: "50%",
            left: "40%",
            animation: "pulse 12s ease-in-out infinite 2s",
          }}
        />
        
        <Box
          sx={{
            position: "absolute",
            width: 350,
            height: 350,
            borderRadius: "50%",
            background: alpha("#fff", 0.05),
            top: "60%",
            left: "70%",
            animation: "pulse 14s ease-in-out infinite 4s",
          }}
        
        />

        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            px: 8,
            py: 6,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Typography
              variant="overline"
              sx={{
                letterSpacing: 3,
                mb: 2,
                display: "block",
                opacity: 0.9,
              }}
            >
              WELCOME TO
            </Typography>

            <Typography
              variant="h2"
              fontWeight={800}
              sx={{
                mb: 3,
                fontSize: { xs: "2.5rem", md: "3.5rem", lg: "4rem" },
                lineHeight: 1.2,
              }}
            >
              CMS Platform
            </Typography>

            <Typography
              variant="h5"
              sx={{
                maxWidth: 500,
                mb: 6,
                opacity: 0.95,
                fontWeight: 400,
                lineHeight: 1.6,
              }}
            >
              Empowering content creators with intuitive tools 
              for building remarkable digital experiences.
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 2,
                    }}
                  >
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 3,
                        background: alpha("#fff", 0.15),
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.5rem",
                        backdropFilter: "blur(10px)",
                      }}
                    >
                      {feature.emoji}
                    </Box>
                    <Box>
                      <Typography
                        variant="h6"
                        fontWeight={600}
                        sx={{ mb: 0.5 }}
                      >
                        {feature.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ opacity: 0.8, maxWidth: 300 }}
                      >
                        {feature.description}
                      </Typography>
                    </Box>
                  </Box>
                </motion.div>
              ))}
            </Box>
          </motion.div>
        </Box>

        <Box
          sx={{
            position: "absolute",
            bottom: 40,
            left: 60,
            display: "flex",
            alignItems: "center",
            gap: 3,
            zIndex: 1,
          }}
        >
          <Typography
            variant="body2"
            sx={{ opacity: 0.7 }}
          >
            Trusted by 5,000+ teams worldwide
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: { xs: 3, md: 5 },
          position: "relative",
          maxWidth: { xs: "100%", lg: "600px" },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: 20,
            right: 20,
          }}
        >
          <ThemeToggle />
        </Box>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{ width: "100%", maxWidth: 480 }}
        >
          <Paper
            elevation={theme.palette.mode === "dark" ? 24 : 8}
            sx={{
              width: "100%",
              maxWidth: 480,
              p: { xs: 4, md: 5 },
              borderRadius: 4,
              background: theme.palette.mode === "dark"
                ? alpha("#1e293b", 0.95)
                : alpha("#ffffff", 0.98),
              backdropFilter: "blur(20px)",
              border: `1px solid ${alpha(
                theme.palette.mode === "dark" ? "#fff" : "#000",
                0.1
              )}`,
            }}
          >
            <Outlet />
          </Paper>
        </motion.div>
      </Box>
    </Box>
  );
}