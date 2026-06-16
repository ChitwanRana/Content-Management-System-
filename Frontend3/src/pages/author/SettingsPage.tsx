import {
  Avatar,
  Box,
  Button,
  Card,
  Chip,
  Divider,
  Grid,
  Stack,
  Switch,
  TextField,
  Typography,
  useTheme,
  alpha,
} from "@mui/material";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { useThemeMode } from "../../context/ThemeContext";
import { profileApi } from "../../api/profileApi";
import { AVATARS } from "../../types/avatar.types";
import { getAvatarUrl } from "../../utils/avatar";

export default function SettingsPage() {
  const { user } = useAuth();
  const { darkMode, toggleTheme } = useThemeMode();
  const theme = useTheme();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.profile?.name ?? "");
  const [selectedAvatar, setSelectedAvatar] = useState(user?.profile?.avatar_id ?? "");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);

    if (selectedFile) {
      const formData = new FormData();
      formData.append("file", selectedFile);
      await profileApi.uploadAvatar(formData);
    } else if (selectedAvatar) {
      await profileApi.updateAvatar({ avatar_id: selectedAvatar });
    }

    window.location.reload();
    setLoading(false);
  };
   
  const previewAvatar = selectedAvatar ? getAvatarUrl({
    avatar_id: selectedAvatar,
  }):
  getAvatarUrl(user?.profile);

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>

      {/* HEADER */}
      <Typography
        variant="h4"
        sx={{
          fontWeight: 800,
          mb: 4,
          background: theme.customGradients.primary,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Settings
      </Typography>

      <Grid container spacing={4}>

        {/* LEFT SIDE */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={cardStyle(theme)}>
            <Stack spacing={3}>

              {/* PROFILE */}
              <Stack spacing={2} alignItems="center">
                <Avatar
                  src={previewAvatar}
                  sx={{ width: 90, height: 90 }}
                >
                  {user?.profile?.name?.[0]}
                </Avatar>

                <TextField
                  fullWidth
                  label="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Stack>

              <Divider />

              {/* AVATAR GRID */}
              <Box>
                <Typography fontWeight={600} mb={1}>
                  Choose Avatar
                </Typography>

                <Grid container spacing={2}>
                  {AVATARS.map((avatar) => (
                    <Grid key={avatar.id}>
                      <Avatar
                        src={avatar.src}
                        sx={{
                          width: 56,
                          height: 56,
                          cursor: "pointer",
                          transition: "0.2s",
                          border:
                            selectedAvatar === avatar.id
                              ? "3px solid"
                              : "2px solid transparent",
                          borderColor: "primary.main",
                          "&:hover": {
                            transform: "scale(1.1)",
                          },
                        }}
                        onClick={() => {
                          setSelectedAvatar(avatar.id);
                          setSelectedFile(null);
                        }}
                      />
                    </Grid>
                  ))}
                </Grid>
              </Box>

              {/* UPLOAD */}
              <Box>
                <Button component="label" variant="outlined">
                  Upload Image
                  <input
                    hidden
                    type="file"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setSelectedFile(file);
                        setSelectedAvatar("");
                      }
                    }}
                  />
                </Button>

                {selectedFile && (
                  <Typography mt={1}>{selectedFile.name}</Typography>
                )}
              </Box>

              <Button variant="contained" onClick={handleSave} disabled={loading}>
                Save Changes
              </Button>
            </Stack>
          </Card>
        </Grid>

        {/* RIGHT SIDE */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Stack spacing={4}>

            {/* ACCOUNT */}
            <Card sx={cardStyle(theme)}>
              <Stack spacing={2}>
                <Typography fontWeight={700}>Account Info</Typography>

                <Box>
                  <Typography color="text.secondary">Email</Typography>
                  <Typography>{user?.email}</Typography>
                </Box>

                <Box>
                  <Typography color="text.secondary">Role</Typography>
                  <Chip label={user?.role} />
                </Box>

                <Box>
                  <Typography color="text.secondary">Verification</Typography>
                  <Chip
                    label={user?.is_verified ? "Verified" : "Unverified"}
                    color={user?.is_verified ? "success" : "warning"}
                  />
                </Box>
              </Stack>
            </Card>

            {/* APPEARANCE */}
            <Card sx={cardStyle(theme)}>
              <Stack direction="row" justifyContent="space-between">
                <Box>
                  <Typography fontWeight={700}>Dark Mode</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Toggle theme
                  </Typography>
                </Box>

                <Switch checked={darkMode} onChange={toggleTheme} />
              </Stack>
            </Card>

            {/* SECURITY */}
            <Card sx={cardStyle(theme)}>
              <Stack spacing={2}>
                <Typography fontWeight={700}>Security</Typography>

                <Button
                  variant="outlined"
                  onClick={() => navigate("/auth/change-password")}
                >
                  Change Password
                </Button>

                <Typography variant="body2" color="text.secondary">
                  Update password via OTP
                </Typography>
              </Stack>
            </Card>

          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}

const cardStyle = (theme: any) => ({
  p: 3,
  borderRadius: 4,
  backdropFilter: "blur(20px)",
  background: alpha(theme.palette.background.paper, 0.9),
  border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
  boxShadow: `0 10px 30px ${alpha(theme.palette.primary.main, 0.08)}`,
});