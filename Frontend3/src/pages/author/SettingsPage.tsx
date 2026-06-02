import {
  Box,
  Card,
  CardContent,
  Divider,
  Grid,
  Stack,
  TextField,
  Typography,
  Button,
  Chip,
  Switch,
  FormControlLabel,
} from "@mui/material";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useThemeMode } from "../../context/ThemeContext";
import { useNavigate } from "react-router-dom";

export default function SettingsPage() {
  const { user } = useAuth();

  const { darkMode, toggleTheme } = useThemeMode();

  const [name, setName] = useState(user?.profile?.name ?? "");
  const navigate = useNavigate();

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
                <TextField
                  label="Avatar URL"
                  fullWidth
                  disabled
                  placeholder="Will be enabled when media uploads are implemented"
                />
              </Grid>
            </Grid>

            <Box mt={3}>
              <Button variant="contained" disabled>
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
