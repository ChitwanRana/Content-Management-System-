import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Typography,
} from "@mui/material";

export default function MyContentPage() {
  return (
    <Box>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Typography variant="h4">
          My Content
        </Typography>

        <Button
          variant="contained"
        >
          Create Content
        </Button>
      </Stack>

      <Card>
        <CardContent>
          <Typography
            variant="h6"
            gutterBottom
          >
            Published Content
          </Typography>

          <Typography
            color="text.secondary"
          >
            Published posts will appear
            here once CMS APIs are
            connected.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}