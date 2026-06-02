import {
  Card,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";

import { useAuth } from "../../context/AuthContext";

export default function AuthorDashboardPage() {
  const { user } =
    useAuth();

  return (
    <>
      <Typography
        variant="h4"
        gutterBottom
      >
        Welcome{" "}
        {
          user?.profile
            ?.name
        }
      </Typography>

      <Grid
        container
        spacing={3}
      >
        <Grid size={6}>
          <Card>
            <CardContent>
              <Typography>
                My Posts
              </Typography>

              <Typography
                variant="h4"
              >
                0
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={6}>
          <Card>
            <CardContent>
              <Typography>
                Draft Posts
              </Typography>

              <Typography
                variant="h4"
              >
                0
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </>
  );
}