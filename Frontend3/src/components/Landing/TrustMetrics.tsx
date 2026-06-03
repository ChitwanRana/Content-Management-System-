import {
  Container,
  Grid,
  Paper,
  Typography,
} from "@mui/material";

const metrics = [
  ["50K+", "Posts"],
  ["1K+", "Authors"],
  ["100+", "Categories"],
  ["99.9%", "Availability"],
];

export default function TrustMetrics() {
  return (
    <Container
      maxWidth="lg"
      sx={{
        py: 10,
      }}
    >
      <Grid
        container
        spacing={4}
      >
        {metrics.map(([value, label]) => (
          <Grid
            key={label}
            size={{
              xs: 6,
              md: 3,
            }}
          >
            <Paper
              sx={{
                p: 4,
                borderRadius: 6,
                textAlign: "center",
              }}
            >
              <Typography variant="h3">
                {value}
              </Typography>

              <Typography>
                {label}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}