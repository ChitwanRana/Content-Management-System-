import {
  Box,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

export default function DraftsPage() {
  return (
    <Box>
      <Typography
        variant="h4"
        gutterBottom
      >
        My Drafts
      </Typography>

      <Card>
        <CardContent>
          <Typography
            variant="h6"
            gutterBottom
          >
            Draft Content
          </Typography>

          <Typography
            color="text.secondary"
          >
            Draft posts will appear here
            once CMS APIs are connected.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}