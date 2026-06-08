import { Paper, Stack, Typography } from "@mui/material";

import MediaUploader from "../media/MediaUploader";

interface Props {
  url: string;
  mediaId?: string;
  postId: string | null;
  onChange: (media: { media_id: string; url: string }) => void;
}

export default function VideoBlock({ url, postId, mediaId, onChange }: Props) {
  return (
    <Paper sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Typography>Video Block</Typography>

        <MediaUploader
          postId={postId}
          mediaId={mediaId}
          accept="video/*"
          onUploaded={onChange}
        />

        {url && (
          <video
            controls
            style={{
              width: "100%",
              borderRadius:10,
            }}
          >
            <source src={url} />
          </video>
        )}
      </Stack>
    </Paper>
  );
}
