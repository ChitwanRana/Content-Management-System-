import { Paper, Stack, Typography, Button } from "@mui/material";

import { DndContext, closestCenter } from "@dnd-kit/core";

import {
  SortableContext,
  horizontalListSortingStrategy,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";

import toast from "react-hot-toast";

import ColumnContainer from "./ColumnContainer";

import SortableColumn from "../dnd/SortableColumn";
import SortableColumnDropZone from "../dnd/SortableColumnDropZone";

import type { ColumnData, Section, Template } from "../../../types/cms.types";

interface Props {
  section: Section;
  template: Template;
  postId: string | null;
  onDelete: () => void;
  onChange: (section: Section) => void;
}

export default function SectionCard({
  section,
  template,
  postId,
  onDelete,
  onChange,
}: Props) {
  const addColumn = () => {
    const maxColumns = template.schema.limits.max_columns_per_section;

    if (section.data.columns.length >= maxColumns) {
      toast.error(`Maximum ${maxColumns} columns allowed`);

      return;
    }

    const newColumn: ColumnData = {
      id: crypto.randomUUID(),
      blocks: [],
    };

    onChange({
      ...section,
      data: {
        columns: [...section.data.columns, newColumn],
      },
    });
  };

  const updateColumn = (columnId: string, updatedColumn: ColumnData) => {
    onChange({
      ...section,
      data: {
        columns: section.data.columns.map((column) =>
          column.id === columnId ? updatedColumn : column,
        ),
      },
    });
  };

  const removeColumn = (columnId: string) => {
    onChange({
      ...section,
      data: {
        columns: section.data.columns.filter(
          (column) => column.id !== columnId,
        ),
      },
    });
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const activeIsColumn = section.data.columns.some(
      (column) => column.id === active.id,
    );

    if (activeIsColumn) {
      const oldIndex = section.data.columns.findIndex(
        (column) => column.id === active.id,
      );

      const newIndex = section.data.columns.findIndex(
        (column) => column.id === over.id,
      );

      if (oldIndex === -1 || newIndex === -1) {
        return;
      }

      onChange({
        ...section,
        data: {
          columns: arrayMove(section.data.columns, oldIndex, newIndex),
        },
      });

      return;
    }

    const maxBlocks = template.schema.limits.max_blocks_per_column;

    const columns = structuredClone(section.data.columns);

    let movedBlock: any = null;

    let sourceColumn = -1;

    let sourceIndex = -1;

    columns.forEach((column, columnIndex) => {
      const blockIndex = column.blocks.findIndex(
        (block) => block.id === active.id,
      );

      if (blockIndex !== -1) {
        movedBlock = column.blocks[blockIndex];

        sourceColumn = columnIndex;

        sourceIndex = blockIndex;
      }
    });

    if (!movedBlock || sourceColumn === -1) {
      return;
    }

    const targetColumn = columns.findIndex((column) => column.id === over.id);

    if (targetColumn !== -1) {
      if (
        sourceColumn !== targetColumn &&
        columns[targetColumn].blocks.length >= maxBlocks
      ) {
        toast.error(`Maximum ${maxBlocks} blocks allowed`);

        return;
      }

      columns[sourceColumn].blocks.splice(sourceIndex, 1);

      columns[targetColumn].blocks.push(movedBlock);

      onChange({
        ...section,
        data: {
          columns,
        },
      });

      return;
    }

    let destinationColumn = -1;

    let destinationIndex = -1;

    columns.forEach((column, columnIndex) => {
      const blockIndex = column.blocks.findIndex(
        (block) => block.id === over.id,
      );

      if (blockIndex !== -1) {
        destinationColumn = columnIndex;

        destinationIndex = blockIndex;
      }
    });

    if (destinationColumn === -1) {
      return;
    }

    if (
      sourceColumn !== destinationColumn &&
      columns[destinationColumn].blocks.length >= maxBlocks
    ) {
      toast.error(`Maximum ${maxBlocks} blocks allowed`);

      return;
    }

    columns[sourceColumn].blocks.splice(sourceIndex, 1);

    columns[destinationColumn].blocks.splice(destinationIndex, 0, movedBlock);

    onChange({
      ...section,
      data: {
        columns,
      },
    });
  };

  const blockIds = section.data.columns.flatMap((column) =>
    column.blocks.map((block) => block.id),
  );

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        backgroundColor: "background.paper",
        width: "100%",
        minWidth: 0,
        overflow: "hidden",
      }}
    >
      {" "}
      <Stack spacing={3}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography variant="h6" fontWeight={600}>
            Section
          </Typography>

          <Button color="error" onClick={onDelete}>
            Delete
          </Button>
        </Stack>

        <Button variant="outlined" onClick={addColumn}>
          Add Column
        </Button>

        <DndContext
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={[
              ...section.data.columns.map((column) => column.id),
              ...blockIds,
            ]}
            strategy={verticalListSortingStrategy}
          >
            <Stack
              direction="row"
              spacing={2}
              alignItems="flex-start"
              flexWrap="wrap"
              sx={{
                width: "100%",
                minWidth: 0,
                "& > *": {
                  flex: "1 1 280px",
                  minWidth: 0,
                  maxWidth: "100%",
                },
              }}
            >
              {section.data.columns.map((column) => (
                <SortableColumn key={column.id} id={column.id}>
                  <SortableColumnDropZone id={column.id}>
                    <ColumnContainer
                      column={column}
                      template={template}
                      postId={postId}
                      onDelete={() => removeColumn(column.id)}
                      onChange={(updatedColumn) =>
                        updateColumn(column.id, updatedColumn)
                      }
                    />
                  </SortableColumnDropZone>
                </SortableColumn>
              ))}
            </Stack>
          </SortableContext>
        </DndContext>
      </Stack>
    </Paper>
  );
}
