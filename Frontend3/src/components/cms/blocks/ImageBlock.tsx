import {
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import MediaUploader from "../media/MediaUploader";

interface Props {
  url: string;
  postId: string | null;
  onChange: (
    url: string
  ) => void;
}

export default function ImageBlock({
  url,
  postId,
  onChange,
}: Props) {
  return (
    <Paper
      sx={{
        p: 2,
      }}
    >
      <Stack spacing={2}>
        <Typography>
          Image Block
        </Typography>

        <MediaUploader
          postId={postId}
          accept="image/*"
          onUploaded={
            onChange
          }
        />

        {url && (
          <img
            src={url}
            alt=""
            style={{
              width: "100%",
              borderRadius: 8,
            }}
          />
        )}
      </Stack>
    </Paper>
  );
}