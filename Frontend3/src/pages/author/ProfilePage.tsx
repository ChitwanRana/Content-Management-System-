import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import { useAuth } from "../../context/AuthContext";

export default function ProfilePage() {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <Box>
      <Typography
        variant="h4"
        gutterBottom
      >
        Profile
      </Typography>

      <Card>
        <CardContent>
          <Stack
            spacing={4}
            alignItems="center"
          >
            <Avatar
              src={
                user.profile?.avatar_url ??
                undefined
              }
              sx={{
                width: 120,
                height: 120,
              }}
            >
              {user.profile?.name?.[0]}
            </Avatar>

            <Typography variant="h5">
              {user.profile?.name}
            </Typography>

            <Chip
              label={user.role}
              color="primary"
            />
          </Stack>

          <Divider sx={{ my: 4 }} />

          <Grid
            container
            spacing={3}
          >
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                color="text.secondary"
              >
                Email
              </Typography>

              <Typography>
                {user.email}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                color="text.secondary"
              >
                Account Status
              </Typography>

              <Typography>
                {user.is_active
                  ? "Active"
                  : "Inactive"}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                color="text.secondary"
              >
                Verified
              </Typography>

              <Typography>
                {user.is_verified
                  ? "Yes"
                  : "No"}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                color="text.secondary"
              >
                Joined
              </Typography>

              <Typography>
                {new Date(
                  user.created_at
                ).toLocaleDateString()}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}