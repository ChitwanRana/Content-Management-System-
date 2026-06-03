import {
  Box,
  Paper,
  Typography,
  Stack,
  Chip,
} from "@mui/material";

import {
  useState,
} from "react";

import TemplateSelectionDialog from "../../components/cms/template/TemplateSelectionDialog";

import type {
  Template
} from "../../types/cms.types";

export default function WorkspacePage() {
  const [
    selectedTemplate,
    setSelectedTemplate,
  ] =
    useState<Template | null>(
      null
    );

  return (
    <>
      <TemplateSelectionDialog
        open={
          !selectedTemplate
        }
        onSelect={
          setSelectedTemplate
        }
      />

      <Box p={4}>
        {!selectedTemplate ? (
          <Typography>
            Select a template
          </Typography>
        ) : (
          <Paper
            sx={{
              p: 4,
            }}
          >
            <Stack
              spacing={2}
            >
              <Typography
                variant="h4"
              >
                Workspace
              </Typography>

              <Typography>
                Selected Template:
              </Typography>

              <Typography
                variant="h6"
              >
                {
                  selectedTemplate.name
                }
              </Typography>

              <Stack
                direction="row"
                spacing={1}
              >
                {selectedTemplate.schema.allowed_blocks.map(
                  (
                    block
                  ) => (
                    <Chip
                      key={
                        block
                      }
                      label={
                        block
                      }
                    />
                  )
                )}
              </Stack>

              <Typography>
                Builder Canvas
                coming next...
              </Typography>
            </Stack>
          </Paper>
        )}
      </Box>
    </>
  );
}