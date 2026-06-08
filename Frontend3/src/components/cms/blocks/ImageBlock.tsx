import { Paper, Stack, Typography } from "@mui/material";

import MediaUploader from "../media/MediaUploader";

interface Props {
  url: string;
  mediaId?:string
  postId: string | null;
  onChange: (media: { media_id: string; url: string }) => void;
}

export default function ImageBlock({ url, postId,mediaId, onChange }: Props) {
  return (
    <Paper sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Typography>Image Block</Typography>

        <MediaUploader postId={postId} mediaId={mediaId} accept="image/*" onUploaded={onChange} />

        {url && (
          <img
            src={url}
            alt=""
            style={{
              width: "100%",
              maxHeight: 350,
              objectFit: "cover",
              borderRadius: 10,
            }}
          />
        )}
      </Stack>
    </Paper>
  );
}
