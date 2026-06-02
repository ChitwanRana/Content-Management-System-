import {
  Box,
  Container,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 6,
      }}
    >
      <Container maxWidth="xl">
        <Divider />

        <Stack
          spacing={2}
          mt={4}
          alignItems="center"
        >
          <Typography
            variant="h6"
          >
            CMS Platform
          </Typography>

          <Typography
            color="text.secondary"
          >
            Modern Content Management
            System
          </Typography>

          <Typography
            color="text.secondary"
          >
            © 2026 CMS Platform
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}