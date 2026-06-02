import {
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import ThemeToggle from "../../theme/ThemeToggle";

export default function LandingNavbar() {
  const navigate = useNavigate();

  return (
    <AppBar
      position="fixed"
      elevation={0}
      color="transparent"
      sx={{
        backdropFilter: "blur(16px)",
        background:
          "rgba(255,255,255,0.08)",
        borderBottom:
          "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Typography
            variant="h6"
            fontWeight={700}
          >
            CMS Platform
          </Typography>

          <Box flexGrow={1} />

          <ThemeToggle />

          <Button
            onClick={() =>
              navigate("/auth/login")
            }
          >
            Login
          </Button>

          <Button
            variant="contained"
            onClick={() =>
              navigate("/auth/register")
            }
          >
            Get Started
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
}