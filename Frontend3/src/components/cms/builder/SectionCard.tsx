import {
  Paper,
  Stack,
  Typography,
  Button,
} from "@mui/material";

import toast from "react-hot-toast";

import ColumnContainer from "./ColumnContainer";

import type {
  Section,
  ColumnData,
  Template,
} from "../../../types/cms.types";

interface Props {
  section: Section;
  template: Template;
  onDelete: () => void;
  onChange: (
    section: Section
  ) => void;
}

export default function SectionCard({
  section,
  template,
  onDelete,
  onChange,
}: Props) {
  const addColumn = () => {
    const maxColumns =
      template.schema.limits
        .max_columns_per_section;

    if (
      section.data.columns
        .length >= maxColumns
    ) {
      toast.error(
        `Maximum ${maxColumns} columns allowed`
      );

      return;
    }

    const newColumn: ColumnData =
      {
        id:
          crypto.randomUUID(),
        blocks: [],
      };

    onChange({
      ...section,
      data: {
        ...section.data,
        columns: [
          ...section.data
            .columns,
          newColumn,
        ],
      },
    });
  };

  const updateColumn = (
    columnId: string,
    updated: ColumnData
  ) => {
    onChange({
      ...section,
      data: {
        ...section.data,
        columns:
          section.data.columns.map(
            (column) =>
              column.id ===
              columnId
                ? updated
                : column
          ),
      },
    });
  };

  const removeColumn = (
    columnId: string
  ) => {
    onChange({
      ...section,
      data: {
        ...section.data,
        columns:
          section.data.columns.filter(
            (column) =>
              column.id !==
              columnId
          ),
      },
    });
  };

  return (
    <Paper
      sx={{
        p: 3,
      }}
    >
      <Stack spacing={2}>
        <Stack
          direction="row"
          justifyContent="space-between"
        >
          <Typography variant="h6">
            Section
          </Typography>

          <Button
            color="error"
            onClick={
              onDelete
            }
          >
            Delete
          </Button>
        </Stack>

        {section.data.columns.map(
          (column) => (
            <ColumnContainer
              key={
                column.id
              }
              column={
                column
              }
              template={
                template
              }
              onDelete={() =>
                removeColumn(
                  column.id
                )
              }
              onChange={(
                updated
              ) =>
                updateColumn(
                  column.id,
                  updated
                )
              }
            />
          )
        )}

        <Button
          variant="outlined"
          onClick={
            addColumn
          }
        >
          Add Column
        </Button>
      </Stack>
    </Paper>
  );
}