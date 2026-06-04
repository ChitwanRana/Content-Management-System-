import {
  Button,
  Paper,
  Stack,
} from "@mui/material";

import TextBlock from "../blocks/TextBlock";
import ImageBlock from "../blocks/ImageBlock";
import VideoBlock from "../blocks/VideoBlock";

import type {
  ColumnData,
} from "../../../types/cms.types";

interface Props {
  column: ColumnData;

  onAddText: () => void;
  onAddImage: () => void;
  onAddVideo: () => void;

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

export default function ColumnContainer({
  column,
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
        p: 2,
      }}
    >
      <Stack spacing={2}>
        {column.blocks.map((block) => {
          switch (block.type) {
            case "text":
              return (
                <TextBlock
                  key={block.id}
                  value={block.data.text ?? ""}
                  onChange={(value) =>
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
                  url={block.data.url}
                  onUpload={(file) =>
                    onImageUpload(
                      block.id,
                      file
                    )
                  }
                />
              );

            case "video":
              return (
                <VideoBlock
                  key={block.id}
                  url={block.data.url}
                  onUpload={(file) =>
                    onVideoUpload(
                      block.id,
                      file
                    )
                  }
                />
              );

            default:
              return null;
          }
        })}

        <Stack
          direction="row"
          spacing={1}
        >
          <Button
            size="small"
            onClick={onAddText}
          >
            + Text
          </Button>

          <Button
            size="small"
            onClick={onAddImage}
          >
            + Image
          </Button>

          <Button
            size="small"
            onClick={onAddVideo}
          >
            + Video
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}