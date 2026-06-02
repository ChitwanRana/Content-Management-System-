import {
  Card,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";

export default function AdminDashboardPage() {
  return (
    <>
      <Typography
        variant="h4"
        gutterBottom
      >
        Admin Dashboard
      </Typography>

      <Grid
        container
        spacing={3}
      >
        <Grid size={4}>
          <Card>
            <CardContent>
              <Typography>
                Total Users
              </Typography>

              <Typography
                variant="h4"
              >
                0
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={4}>
          <Card>
            <CardContent>
              <Typography>
                Total Posts
              </Typography>

              <Typography
                variant="h4"
              >
                0
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={4}>
          <Card>
            <CardContent>
              <Typography>
                Total Media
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