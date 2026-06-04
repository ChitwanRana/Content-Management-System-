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

export default function VideoBlock({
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
          Video Block
        </Typography>

        <MediaUploader
          postId={postId}
          accept="video/*"
          onUploaded={
            onChange
          }
        />

        {url && (
          <video
            controls
            style={{
              width: "100%",
            }}
          >
            <source
              src={url}
            />
          </video>
        )}
      </Stack>
    </Paper>
  );
}