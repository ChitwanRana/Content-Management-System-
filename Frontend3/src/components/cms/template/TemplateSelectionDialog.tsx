import {
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  CircularProgress,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import { useEffect, useState } from "react";

import TemplateCard from "./TemplateCard";

import { cmsService } from "../../../services/cmsService";

import type { Template } from "../../../types/cms.types";

interface Props {
  open: boolean;

  onClose: () => void;

  onSelect: (
    template: Template
  ) => void;
}

export default function TemplateSelectionDialog({ open, onSelect, onClose }: Props) {
  const [templates, setTemplates] = useState<Template[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await cmsService.getTemplates();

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
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle sx={{ m: 0, p: 2 }}>
        Choose Template
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={(theme) => ({
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        {loading ? (
          <CircularProgress />
        ) : (
          <Grid container spacing={3}>
            {templates.map((template) => (
              <Grid
                size={{
                  xs: 12,
                  md: 4,
                }}
                key={template.id}
              >
                <TemplateCard template={template} onSelect={onSelect} />
              </Grid>
            ))}
          </Grid>
        )}
      </DialogContent>
    </Dialog>
  );
}
