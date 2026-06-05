import {
  Box,
  Paper,
  Typography,
  Button,
  Stack,
} from "@mui/material";

import {
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import TemplateSelectionDialog from "../../components/cms/template/TemplateSelectionDialog";

import type {
  Template,
} from "../../types/cms.types";

export default function WorkspacePage() {
  const navigate =
    useNavigate();

  const [
    openTemplateDialog,
    setOpenTemplateDialog,
  ] = useState(false);

  const handleTemplateSelect =
    (
      template: Template
    ) => {
      sessionStorage.setItem(
        "selectedTemplate",
        JSON.stringify(
          template
        )
      );

      setOpenTemplateDialog(
        false
      );

      navigate(
        "/app/workspace/editor"
      );
    };

  return (
    <>
      <TemplateSelectionDialog
        open={
          openTemplateDialog
        }
        onClose={() =>
          setOpenTemplateDialog(
            false
          )
        }
        onSelect={
          handleTemplateSelect
        }
      />

      <Box p={4}>
        <Paper
          sx={{
            p: 4,
          }}
        >
          <Stack spacing={3}>
            <Typography
              variant="h4"
            >
              Workspace
            </Typography>

            <Typography
              color="text.secondary"
            >
              Create, edit and
              publish content
              using CMS
              templates.
            </Typography>

            <Button
              variant="contained"
              size="large"
              onClick={() =>
                setOpenTemplateDialog(
                  true
                )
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