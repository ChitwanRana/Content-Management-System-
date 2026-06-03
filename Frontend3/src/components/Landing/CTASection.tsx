import {
  Box,
  Button,
  Container,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

export default function CTASection() {
  const navigate = useNavigate();

  const theme = useTheme();

  return (
    <Container
      maxWidth="lg"
      sx={{
        py: 12,
      }}
    >
      <Box
        sx={{
          background:
            theme.customGradients.primary,

          borderRadius: 8,

          p: {
            xs: 4,
            md: 8,
          },

          textAlign: "center",

          color: "white",
        }}
      >
        <Stack spacing={3}>
          <Typography
            variant="h3"
            fontWeight={700}
          >
            Ready to Build Content Faster?
          </Typography>

          <Typography>
            Join the platform and start
            creating modern content.
          </Typography>

          <Box>
            <Button
              size="large"
              variant="contained"
              color="inherit"
              onClick={() =>
                navigate(
                  "/auth/register"
                )
              }
            >
              Create Account
            </Button>
          </Box>
        </Stack>
      </Box>
    </Container>
  );
}