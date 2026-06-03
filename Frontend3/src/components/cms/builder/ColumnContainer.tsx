// src/components/cms/builder/ColumnContainer.tsx

import {
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import TextBlock from "../blocks/TextBlock";
import ImageBlock from "../blocks/ImageBlock";
import VideoBlock from "../blocks/VideoBlock";

import type {
  ColumnData,
} from "../../../types/cms.types";

interface Props {
  column: ColumnData;

  onTextChange: (
    blockId: string,
    value: string
  ) => void;
}

export default function ColumnContainer({
  column,
  onTextChange,
}: Props) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        minHeight: 200,
      }}
    >
      <Stack spacing={2}>
        <Typography
          variant="subtitle2"
        >
          Column
        </Typography>

        {column.blocks.map(
          (block) => {
            switch (
              block.type
            ) {
              case "text":
                return (
                  <TextBlock
                    key={block.id}
                    value={
                      block.data
                        ?.text ?? ""
                    }
                    onChange={(
                      value
                    ) =>
                      onTextChange(
                        block.id,
                        value
                      )
                    }
                  />
                );

              case "image":
                return (
                  <ImageBlock
                    key={block.id}
                    url={
                      block.data
                        ?.url
                    }
                  />
                );

              case "video":
                return (
                  <VideoBlock
                    key={block.id}
                    url={
                      block.data
                        ?.url
                    }
                  />
                );

              default:
                return null;
            }
          }
        )}
      </Stack>
    </Paper>
  );
}