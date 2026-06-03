import {
  Box,
  Button,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import { motion } from "framer-motion";

export default function DashboardMockup() {
  return (
    <motion.div
      animate={{
        y: [0, -12, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
      }}
    >
      <Paper
        elevation={12}
        sx={{
          p: 3,
          borderRadius: 6,
          minHeight: 500,
        }}
      >
        <Stack spacing={2}>
          <Typography
            variant="h5"
            fontWeight={700}
          >
            Create New Content
          </Typography>

          <Box
            sx={{
              p: 2,
              borderRadius: 4,
              border:
                "2px dashed rgba(0,0,0,0.15)",
            }}
          >
            Hero Block
          </Box>

          <Box
            sx={{
              p: 2,
              borderRadius: 4,
              border:
                "2px dashed rgba(0,0,0,0.15)",
            }}
          >
            Text Block
          </Box>

          <Box
            sx={{
              p: 2,
              borderRadius: 4,
              border:
                "2px dashed rgba(0,0,0,0.15)",
            }}
          >
            Image Block
          </Box>

          <Stack
            direction="row"
            spacing={2}
          >
            <Button variant="outlined">
              Save Draft
            </Button>

            <Button variant="contained">
              Publish
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </motion.div>
  );
}