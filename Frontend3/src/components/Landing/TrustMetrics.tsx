import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
} from "@mui/material";

import { motion } from "framer-motion";

import {
  Article,
  People,
  Category,
  CloudDone,
} from "@mui/icons-material";

const metrics = [
  {
    value: "50K+",
    label: "Posts Published",
    icon: <Article />,
    color: "#3b82f6",
  },
  {
    value: "1K+",
    label: "Active Authors",
    icon: <People />,
    color: "#10b981",
  },
  {
    value: "100+",
    label: "Categories",
    icon: <Category />,
    color: "#8b5cf6",
  },
  {
    value: "99.9%",
    label: "Availability",
    icon: <CloudDone />,
    color: "#f59e0b",
  },
];

export default function TrustMetrics() {
  return (
    <Box
      sx={{
        py: 8,
        background: (theme) =>
          theme.palette.mode === "dark"
            ? "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)"
            : "linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)",
      }}
    >
      <Container maxWidth="xl">
        <Grid
          container
          spacing={3}
        >
          {metrics.map((metric, index) => (
            <Grid
              key={metric.label}
              size={{ xs: 6, md: 3 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.5,
                }}
                viewport={{ once: true }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    borderRadius: 4,
                    textAlign: "center",
                    background: (theme) =>
                      theme.palette.mode === "dark"
                        ? "rgba(30, 41, 59, 0.5)"
                        : "rgba(255, 255, 255, 0.8)",
                    backdropFilter: "blur(10px)",
                    border: (theme) =>
                      `1px solid ${theme.palette.divider}`,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow:
                        "0 8px 16px -8px rgba(0, 0, 0, 0.1)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: "50%",
                      background: `${metric.color}15`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mx: "auto",
                      mb: 2,
                      color: metric.color,
                    }}
                  >
                    {metric.icon}
                  </Box>

                  <Typography
                    variant="h3"
                    fontWeight={700}
                    sx={{
                      background: `linear-gradient(135deg, ${metric.color} 0%, ${metric.color}cc 100%)`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      mb: 0.5,
                    }}
                  >
                    {metric.value}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    fontWeight={500}
                  >
                    {metric.label}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}