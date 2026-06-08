import {
  Box,
  Container,
  Divider,
  Stack,
  Typography,
  Grid,
  IconButton,
  Link,
} from "@mui/material";

import {
  GitHub as GitHubIcon,
  Twitter as TwitterIcon,
  LinkedIn as LinkedInIcon,
} from "@mui/icons-material";

const footerLinks = {
  Product: [
    { label: "Features", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "Security", href: "#" },
    { label: "Roadmap", href: "#" },
  ],
  Resources: [
    { label: "Documentation", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Changelog", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ],
  Legal: [
    { label: "Terms of Service", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 8,
        background: (theme) =>
          theme.palette.mode === "dark"
            ? "#0f172a"
            : "#f8fafc",
        borderTop: (theme) =>
          `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="xl">
        <Grid
          container
          spacing={4}
        >
          <Grid size={{ xs: 12, md: 4 }}>
            <Stack spacing={2}>
              <Typography
                variant="h5"
                fontWeight={700}
                sx={{
                  background:
                    "linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                CMS Platform
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ maxWidth: 300 }}
              >
                Modern content management system for creating,
                publishing, and managing your content with ease.
              </Typography>

              <Stack
                direction="row"
                spacing={1}
              >
                <IconButton
                  size="small"
                  sx={{
                    color: "text.secondary",
                    "&:hover": {
                      color: "primary.main",
                      background: "primary.main10",
                    },
                  }}
                >
                  <GitHubIcon fontSize="small" />
                </IconButton>

                <IconButton
                  size="small"
                  sx={{
                    color: "text.secondary",
                    "&:hover": {
                      color: "primary.main",
                      background: "primary.main10",
                    },
                  }}
                >
                  <TwitterIcon fontSize="small" />
                </IconButton>

                <IconButton
                  size="small"
                  sx={{
                    color: "text.secondary",
                    "&:hover": {
                      color: "primary.main",
                      background: "primary.main10",
                    },
                  }}
                >
                  <LinkedInIcon fontSize="small" />
                </IconButton>
              </Stack>
            </Stack>
          </Grid>

          {Object.entries(footerLinks).map(
            ([category, links]) => (
              <Grid
                key={category}
                size={{ xs: 6, md: 2 }}
              >
                <Typography
                  variant="subtitle2"
                  fontWeight={700}
                  gutterBottom
                  sx={{ mb: 2 }}
                >
                  {category}
                </Typography>

                <Stack spacing={1.5}>
                  {links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      underline="hover"
                      color="text.secondary"
                      sx={{
                        fontSize: "0.875rem",
                        transition: "color 0.2s",
                        "&:hover": {
                          color: "primary.main",
                        },
                      }}
                    >
                      {link.label}
                    </Link>
                  ))}
                </Stack>
              </Grid>
            )
          )}
        </Grid>

        <Divider sx={{ my: 4 }} />

        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
        >
          <Typography
            variant="body2"
            color="text.secondary"
          >
            © 2026 CMS Platform. All rights reserved.
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            Made with ❤️ for content creators
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}