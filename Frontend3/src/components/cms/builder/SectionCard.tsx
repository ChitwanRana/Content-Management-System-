// src/components/cms/builder/SectionCard.tsx

import {
  Grid,
  Paper,
} from "@mui/material";

import ColumnContainer from "./ColumnContainer";

import type {
  Section,
} from "../../../types/cms.types";

interface Props {
  section: Section;

  onTextChange: (
    blockId: string,
    value: string
  ) => void;
}

export default function SectionCard({
  section,
  onTextChange,
}: Props) {
  const columns =
    section.data.columns;

  return (
    <Paper
      sx={{
        p: 3,
      }}
    >
      <Grid
        container
        spacing={2}
      >
        {columns.map(
          (column) => (
            <Grid
              key={column.id}
              size={{
                xs: 12,
                md:
                  12 /
                  columns.length,
              }}
            >
              <ColumnContainer
                column={column}
                onTextChange={
                  onTextChange
                }
              />
            </Grid>
          )
        )}
      </Grid>
    </Paper>
  );
}