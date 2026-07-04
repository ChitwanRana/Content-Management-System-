import { Paper, Stack, Typography, Button, Alert } from "@mui/material";

import { useState } from "react";

import MediaUploader from "../media/MediaUploader";

import MediaLibraryDialog from "../media/MediaLibraryDialog";

interface Props {
  url: string;
  mediaId?: string;
  postId: string | null;
  onChange: (media: { media_id: string; url: string }) => void;
}

export default function ImageBlock({ url, mediaId, postId, onChange }: Props) {
  const [openLibrary, setOpenLibrary] = useState(false);

  return (
    <Paper sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Typography variant="subtitle1" fontWeight="medium">
          Image Block
        </Typography>

        {!postId && (
          <Alert severity="warning" sx={{ width: "100%" }}>
            Save draft first before uploading media.
          </Alert>
        )}

        <Stack direction="row" spacing={2} alignItems="center">
          <MediaUploader
            postId={postId}
            mediaId={mediaId}
            accept="image/*"
            onUploaded={onChange}
          />

          <Button
            variant="outlined"
            onClick={() => setOpenLibrary(true)}
            disabled={!postId}
          >
            Choose From Library
          </Button>
        </Stack>

        <MediaLibraryDialog
          open={openLibrary}
          mediaType="image"
          onClose={() => setOpenLibrary(false)}
          onSelect={onChange}
        />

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
