import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";

import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";

import DashboardMockup from "./DashboardMockup";

export default function HeroSection() {
  const navigate = useNavigate();

  const theme = useTheme();

  return (
    <Box
      sx={{
        background:
          theme.customGradients.hero,

        minHeight: "100vh",

        display: "flex",
        alignItems: "center",

        overflow: "hidden",
      }}
    >
      <Container maxWidth="xl">
        <Grid
          container
          spacing={8}
          alignItems="center"
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div
              initial={{
                opacity: 0,
                x: -40,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
            >
              <Stack spacing={4}>
                <Typography
                  variant="h1"
                  fontWeight={800}
                >
                  Build, Manage &
                  Publish Content
                </Typography>

                <Typography
                  variant="h5"
                  color="text.secondary"
                >
                  A modern content
                  management system
                  built for authors and
                  publishing teams.
                </Typography>

                <Stack
                  direction="row"
                  spacing={2}
                >
                  <Button
                    size="large"
                    variant="contained"
                    onClick={() =>
                      navigate(
                        "/auth/register"
                      )
                    }
                  >
                    Get Started
                  </Button>

                  <Button
                    size="large"
                    variant="outlined"
                    onClick={() =>
                      navigate(
                        "/auth/login"
                      )
                    }
                  >
                    Login
                  </Button>
                </Stack>
              </Stack>
            </motion.div>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <DashboardMockup />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}