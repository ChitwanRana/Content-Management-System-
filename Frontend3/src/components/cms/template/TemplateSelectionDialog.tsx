import {
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  CircularProgress,
} from "@mui/material";

import {
  useEffect,
  useState,
} from "react";

import TemplateCard from "./TemplateCard";

import {
  cmsService,
} from "../../../services/cmsService";

import type {
  Template,
} from "../../../types/cms.types";

interface Props {
  open: boolean;
  onSelect: (
    template: Template
  ) => void;
}

export default function TemplateSelectionDialog({
  open,
  onSelect,
}: Props) {
  const [
    templates,
    setTemplates,
  ] = useState<
    Template[]
  >([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  useEffect(() => {
    const load =
      async () => {
        try {
          const data =
            await cmsService.getTemplates();

          setTemplates(data);
        } finally {
          setLoading(false);
        }
      };

    if (open) {
      void load();
    }
  }, [open]);

  return (
    <Dialog
      open={open}
      maxWidth="lg"
      fullWidth
    >
      <DialogTitle>
        Choose Template
      </DialogTitle>

      <DialogContent>
        {loading ? (
          <CircularProgress />
        ) : (
          <Grid
            container
            spacing={3}
          >
            {templates.map(
              (
                template
              ) => (
                <Grid
                  size={{
                    xs: 12,
                    md: 4,
                  }}
                  key={
                    template.id
                  }
                >
                  <TemplateCard
                    template={
                      template
                    }
                    onSelect={
                      onSelect
                    }
                  />
                </Grid>
              )
            )}
          </Grid>
        )}
      </DialogContent>
    </Dialog>
  );
}