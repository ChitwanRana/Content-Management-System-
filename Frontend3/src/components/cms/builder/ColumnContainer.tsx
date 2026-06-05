import { Paper, Stack, Typography, Button, IconButton } from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";

import toast from "react-hot-toast";

import TextBlock from "../blocks/TextBlock";
import ImageBlock from "../blocks/ImageBlock";
import VideoBlock from "../blocks/VideoBlock";

import { mediaService } from "../../../services/mediaService";

import type { Block, ColumnData, Template } from "../../../types/cms.types";

interface Props {
  column: ColumnData;
  template: Template;
  postId: string | null;
  onDelete: () => void;
  onChange: (column: ColumnData) => void;
}

export default function ColumnContainer({
  column,
  template,
  postId,
  onDelete,
  onChange,
}: Props) {
  const addBlock = (type: "text" | "image" | "video") => {
    const maxBlocks = template.schema.limits.max_blocks_per_column;

    if (column.blocks.length >= maxBlocks) {
      toast.error(`Maximum ${maxBlocks} blocks allowed`);

      return;
    }

    const newBlock: Block = {
      id: crypto.randomUUID(),
      type,
      data: {},
    };

    onChange({
      ...column,
      blocks: [...column.blocks, newBlock],
    });
  };

  const updateBlock = (blockId: string, data: Record<string, any>) => {
    onChange({
      ...column,
      blocks: column.blocks.map((block) =>
        block.id === blockId
          ? {
              ...block,
              data,
            }
          : block,
      ),
    });
  };

  const deleteBlock = async (block: Block) => {
    try {
      if (block.data?.media_id) {
        await mediaService.deleteMedia(block.data.media_id);
      }

      onChange({
        ...column,
        blocks: column.blocks.filter((current) => current.id !== block.id),
      });

      toast.success("Block removed");
    } catch {
      toast.error("Failed to delete media");
    }
  };

  const renderBlock = (block: Block) => {
    switch (block.type) {
      case "text":
        return (
          <TextBlock
            value={block.data.text ?? ""}
            onChange={(value) =>
              updateBlock(block.id, {
                text: value,
              })
            }
          />
        );

      case "image":
        return (
          <ImageBlock
            url={block.data.url ?? ""}
            mediaId={block.data.media_id}
            postId={postId}
            onChange={(media) =>
              updateBlock(block.id, {
                media_id: media.media_id,
                url: media.url,
              })
            }
          />
        );

      case "video":
        return (
          <VideoBlock
            url={block.data.url ?? ""}
            mediaId={block.data.media_id}
            postId={postId}
            onChange={(media) =>
              updateBlock(block.id, {
                media_id: media.media_id,
                url: media.url,
              })
            }
          />
        );

      default:
        return null;
    }
  };

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
      }}
    >
      <Stack spacing={2}>
        <Stack direction="row" justifyContent="space-between">
          <Typography>Column</Typography>

          <IconButton color="error" onClick={onDelete}>
            <DeleteIcon />
          </IconButton>
        </Stack>

        <Typography variant="body2" color="text.secondary">
          Blocks: {column.blocks.length}
        </Typography>

        <Stack direction="row" spacing={1}>
          {template.schema.allowed_blocks.includes("text") && (
            <Button variant="outlined" onClick={() => addBlock("text")}>
              Text
            </Button>
          )}

          {template.schema.allowed_blocks.includes("image") && (
            <Button variant="outlined" onClick={() => addBlock("image")}>
              Image
            </Button>
          )}

          {template.schema.allowed_blocks.includes("video") && (
            <Button variant="outlined" onClick={() => addBlock("video")}>
              Video
            </Button>
          )}
        </Stack>

        {column.blocks.map((block) => (
          <Paper
            key={block.id}
            sx={{
              p: 2,
              position: "relative",
            }}
          >
            <IconButton
              color="error"
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
              }}
              onClick={() => deleteBlock(block)}
            >
              <DeleteIcon />
            </IconButton>

            {renderBlock(block)}
          </Paper>
        ))}
      </Stack>
    </Paper>
  );
}
