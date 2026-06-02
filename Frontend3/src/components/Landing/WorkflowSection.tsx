import {
  Box,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import { motion } from "framer-motion";

const steps = [
  "Create Content",
  "Save Draft",
  "Review",
  "Publish",
];

export default function WorkflowSection() {
  return (
    <Container
      maxWidth="lg"
      sx={{ py: 12 }}
    >
      <Stack
        spacing={2}
        alignItems="center"
        mb={8}
      >
        <Typography
          variant="h2"
          fontWeight={700}
        >
          Simple Workflow
        </Typography>

        <Typography
          variant="h6"
          color="text.secondary"
        >
          From idea to publication.
        </Typography>
      </Stack>

      <Stack
        direction={{
          xs: "column",
          md: "row",
        }}
        spacing={4}
        justifyContent="center"
      >
        {steps.map(
          (step, index) => (
            <motion.div
              key={step}
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                delay:
                  index * 0.2,
              }}
              viewport={{
                once: true,
              }}
            >
              <Paper
                elevation={4}
                sx={{
                  p: 4,
                  borderRadius: 6,
                  minWidth: 220,
                  textAlign: "center",
                }}
              >
                <Typography
                  variant="h4"
                  fontWeight={700}
                  color="primary"
                >
                  {index + 1}
                </Typography>

                <Typography
                  variant="h6"
                  mt={2}
                >
                  {step}
                </Typography>
              </Paper>
            </motion.div>
          )
        )}
      </Stack>

      <Box
        sx={{
          mt: 6,
          textAlign: "center",
        }}
      >
        <Typography
          color="text.secondary"
        >
          Create → Draft → Review → Publish
        </Typography>
      </Box>
    </Container>
  );
}