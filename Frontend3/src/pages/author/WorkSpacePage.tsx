import {
  Box,
  Button,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

export default function WorkspacePage() {
  return (
    <Stack spacing={3}>
      <Typography
        variant="h4"
      >
        Workspace
      </Typography>

      <Paper
        elevation={2}
        sx={{
          minHeight: "75vh",
          border: "2px dashed",
          borderColor:
            "divider",
          display: "flex",
          alignItems:
            "center",
          justifyContent:
            "center",
        }}
      >
        <Stack
          spacing={3}
          alignItems="center"
        >
          <Typography
            variant="h5"
          >
            Content Builder
          </Typography>

          <Typography>
            Your drag-and-drop
            page builder will
            appear here.
          </Typography>

          <Box>
            <Button
              variant="contained"
            >
              Create Content
            </Button>
          </Box>
        </Stack>
      </Paper>
    </Stack>
  );
}