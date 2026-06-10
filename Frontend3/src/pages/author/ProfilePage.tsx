import {
  Avatar,
  Box,
  Card,
  Grid,
  Stack,
  Typography,
  useTheme,
  alpha,
  Chip,
} from "@mui/material";

import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { getAvatarUrl } from "../../utils/avatar";

export default function ProfilePage() {
  const { user } = useAuth();
  const theme = useTheme();

  if (!user) return null;

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Grid container spacing={4}>
        {/* LEFT SIDE - PROFILE CARD */}
        <Grid size={{ xs: 12, md: 4 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card
              sx={{
                p: 4,
                borderRadius: 4,
                textAlign: "center",
                backdropFilter: "blur(20px)",
                background:
                  theme.palette.mode === "dark"
                    ? alpha("#111827", 0.85)
                    : alpha("#ffffff", 0.95),
                border: `1px solid ${alpha(
                  theme.palette.mode === "dark" ? "#fff" : "#000",
                  0.08
                )}`,
              }}
            >
              <Stack spacing={3} alignItems="center">
                <Box
                  sx={{
                    width: 120,
                    height: 120,
                    borderRadius: "50%",
                    background: theme.customGradients.primary,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: `0 10px 30px ${alpha(
                      theme.palette.primary.main,
                      0.4
                    )}`,
                  }}
                >
                  <Avatar
                    src={getAvatarUrl(user.profile)}
                    sx={{ width: 100, height: 100 }}
                  >
                    {user.profile?.name?.[0]}
                  </Avatar>
                </Box>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 800, letterSpacing: "-0.02em" }}
                >
                  {user.profile?.name}
                </Typography>


                <Typography sx={{ color: "text.secondary" }}>
                  {user.email}
                </Typography>

                <Chip
                  label={user.role}
                  sx={{
                    fontWeight: 700,
                    background: theme.customGradients.primary,
                    color: "#fff",
                  }}
                />
              </Stack>
            </Card>
          </motion.div>
        </Grid>


        {/* RIGHT SIDE - INFO PANEL */}
        <Grid size={{ xs: 12, md: 8 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card
              sx={{
                p: { xs: 3, md: 4 },
                borderRadius: 4,
                backdropFilter: "blur(20px)",
                background:
                  theme.palette.mode === "dark"
                    ? alpha("#111827", 0.85)
                    : alpha("#ffffff", 0.95),
                border: `1px solid ${alpha(
                  theme.palette.mode === "dark" ? "#fff" : "#000",
                  0.08
                )}`,
              }}
            >
              <Typography
                sx={{
                  fontSize: "1.5rem",
                  fontWeight: 800,
                  mb: 3,
                  background: theme.customGradients.primary,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Account Details
              </Typography>
              <Grid container spacing={3}>
                {[                  {
                    label: "Account Status",
                    value: user.is_active ? "Active" : "Inactive",
                    highlight: user.is_active,
                  },
                  {
                    label: "Verification",
                    value: user.is_verified ? "Verified" : "Not Verified",
                    highlight: user.is_verified,
                  },
                  {
                    label: "Joined Date",
                    value: new Date(user.created_at).toLocaleDateString(),
                  },
                  {
                    label: "User Role",
                    value: user.role,
                  },
                ].map((item, i) => (
                  <Grid key={item.label} size={{ xs: 12, sm: 6 }}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                    >
                      <Box
                        sx={{
                          p: 3,
                          borderRadius: 3,
                          background: alpha(
                            theme.palette.primary.main,
                            0.04
                          ),
                          border: `1px solid ${alpha(
                            theme.palette.primary.main,
                            0.12
                          )}`,
                          transition: "all 0.25s ease",
                          "&:hover": {
                            transform: "translateY(-4px)",
                            background: alpha(
                              theme.palette.primary.main,
                              0.08
                            ),
                          },
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: "0.75rem",
                            textTransform: "uppercase",
                            letterSpacing: 1,
                            color: "text.secondary",
                            mb: 1,
                          }}
                        >
                          {item.label}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "1.1rem",
                            fontWeight: 700,
                            color: item.highlight
                              ? "success.main"
                              : "text.primary",
                          }}
                        >
                          {item.value}
                        </Typography>
                      </Box>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </Card>
          </motion.div>
        </Grid>
      </Grid>
    </Box>
  );
}