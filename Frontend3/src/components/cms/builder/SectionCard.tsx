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

  onAddText: (
    columnId: string
  ) => void;

  onAddImage: (
    columnId: string
  ) => void;

  onAddVideo: (
    columnId: string
  ) => void;

  onTextChange: (
    blockId: string,
    value: string
  ) => void;

  onImageUpload: (
    blockId: string,
    file: File
  ) => Promise<void>;

  onVideoUpload: (
    blockId: string,
    file: File
  ) => Promise<void>;
}

export default function SectionCard({
  section,
  onAddText,
  onAddImage,
  onAddVideo,
  onTextChange,
  onImageUpload,
  onVideoUpload,
}: Props) {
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
        {section.data.columns.map(
          (column) => (
            <Grid
              size={{
                xs: 12,
                md:
                  12 /
                  section.data.columns.length,
              }}
              key={column.id}
            >
              <ColumnContainer
                column={column}
                onAddText={() =>
                  onAddText(column.id)
                }
                onAddImage={() =>
                  onAddImage(column.id)
                }
                onAddVideo={() =>
                  onAddVideo(column.id)
                }
                onTextChange={
                  onTextChange
                }
                onImageUpload={
                  onImageUpload
                }
                onVideoUpload={
                  onVideoUpload
                }
              />
            </Grid>
          )
        )}
      </Grid>
    </Paper>
  );
}