import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  FormControlLabel,
  Grid,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { useThemeMode } from "../../context/ThemeContext";

import { profileApi } from "../../api/profileApi";
import { AVATARS } from "../../types/avatar.types";

export default function SettingsPage() {
  const { user } = useAuth();

  const { darkMode, toggleTheme } = useThemeMode();

  const navigate = useNavigate();

  const [name, setName] = useState(user?.profile?.name ?? "");

  const [selectedAvatar, setSelectedAvatar] = useState(
    user?.profile?.avatar_id ?? "",
  );

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    try {
      setLoading(true);

      if (selectedFile) {
        const formData = new FormData();

        formData.append("file", selectedFile);

        await profileApi.uploadAvatar(formData);
      } else if (selectedAvatar) {
        await profileApi.updateAvatar({
          avatar_id: selectedAvatar,
        });
      }

      window.location.reload();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>

      <Stack spacing={3}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Profile Settings
            </Typography>

            <Divider sx={{ mb: 3 }} />

            <Grid container spacing={3}>
              <Grid size={{ xs: 12 }}>
                <TextField
                  label="Full Name"
                  fullWidth
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Choose Avatar
                </Typography>

                <Stack direction="row" spacing={2} flexWrap="wrap">
                  {AVATARS.map((avatar) => (
                    <Avatar
                      key={avatar.id}
                      src={avatar.src}
                      sx={{
                        width: 64,
                        height: 64,
                        cursor: "pointer",
                        border:
                          selectedAvatar === avatar.id
                            ? "3px solid #1976d2"
                            : "2px solid transparent",
                      }}
                      onClick={() => {
                        setSelectedAvatar(avatar.id);

                        setSelectedFile(null);
                      }}
                    />
                  ))}
                </Stack>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Or Upload Custom Picture
                </Typography>

                <Button component="label" variant="outlined">
                  Select Image
                  <input
                    hidden
                    type="file"
                    accept="image/*"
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
              </Grid>
            </Grid>

            <Box mt={3}>
              <Button
                variant="contained"
                onClick={handleSave}
                disabled={loading}
              >
                Save Changes
              </Button>
            </Box>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Appearance
            </Typography>

            <Divider sx={{ mb: 3 }} />

            <FormControlLabel
              control={<Switch checked={darkMode} onChange={toggleTheme} />}
              label={darkMode ? "Dark Mode" : "Light Mode"}
            />
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Account Information
            </Typography>

            <Divider sx={{ mb: 3 }} />

            <Stack spacing={2}>
              <Box>
                <Typography color="text.secondary">Email</Typography>

                <Typography>{user?.email}</Typography>
              </Box>

              <Box>
                <Typography color="text.secondary">Role</Typography>

                <Chip label={user?.role} color="primary" />
              </Box>

              <Box>
                <Typography color="text.secondary">
                  Verification Status
                </Typography>

                <Chip
                  label={user?.is_verified ? "Verified" : "Unverified"}
                  color={user?.is_verified ? "success" : "warning"}
                />
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Security
            </Typography>

            <Divider sx={{ mb: 3 }} />

            <Button
              variant="outlined"
              onClick={() => navigate("/auth/change-password")}
            >
              Change Password
            </Button>

            <Typography mt={2} color="text.secondary">
              Change your account password using email-based OTP verification.
            </Typography>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
}
