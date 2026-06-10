import { Paper, Stack, Typography, Button } from "@mui/material";

import { useState } from "react";

import MediaUploader from "../media/MediaUploader";

import MediaLibraryDialog from "../media/MediaLibraryDialog";

interface Props {
  url: string;
  mediaId?: string;
  postId: string | null;
  onChange: (media: { media_id: string; url: string }) => void;
}

export default function VideoBlock({ url, mediaId, postId, onChange }: Props) {
  const [openLibrary, setOpenLibrary] = useState(false);

  return (
    <Paper sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Typography>Video Block</Typography>

        <Stack direction="row" spacing={2}>
          <MediaUploader
            postId={postId}
            mediaId={mediaId}
            accept="video/*"
            onUploaded={onChange}
          />

          <Button variant="outlined" onClick={() => setOpenLibrary(true)}>
            Choose From Library
          </Button>
        </Stack>

        <MediaLibraryDialog
          open={openLibrary}
          mediaType="video"
          onClose={() => setOpenLibrary(false)}
          onSelect={onChange}
        />

        {url && (
          <video
            controls
            style={{
              width: "100%",
              borderRadius: 10,
            }}
          >
            <source src={url} />
          </video>
        )}
      </Stack>
    </Paper>
  );
}
