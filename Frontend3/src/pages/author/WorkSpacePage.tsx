import {
  Box,
  Button,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import {
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import TemplateSelectionDialog from "../../components/cms/template/TemplateSelectionDialog";

import { cmsService } from "../../services/cmsService";

import type {
  Template,
  CreatePostPayload,
} from "../../types/cms.types";

export default function WorkspacePage() {
  const navigate = useNavigate();

  const [dialogOpen, setDialogOpen] =
    useState(false);

const handleTemplateSelect = (
  template: Template
) => {
  navigate(
    "/app/workspace/new",
    {
      state: {
        template,
      },
    }
  );
};

  return (
    <>
      <TemplateSelectionDialog
        open={dialogOpen}
        onClose={() =>
          setDialogOpen(false)
        }
        onSelect={
          handleTemplateSelect
        }
      />

      <Box p={4}>
        <Paper
          sx={{
            p: 5,
          }}
        >
          <Stack spacing={3}>
            <Typography variant="h4">
              Workspace
            </Typography>

            <Typography color="text.secondary">
              Create and manage
              your content.
            </Typography>

            <Button
              variant="contained"
              size="large"
              onClick={() =>
                setDialogOpen(true)
              }
            >
              Create New Post
            </Button>
          </Stack>
        </Paper>
      </Box>
    </>
  );
}