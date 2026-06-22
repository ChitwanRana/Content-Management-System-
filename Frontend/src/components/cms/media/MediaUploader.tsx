import { Box, Button, Alert, CircularProgress } from "@mui/material";

import { useState } from "react";

import toast from "react-hot-toast";

import { mediaService } from "../../../services/mediaService";

interface Props {
  postId: string | null;
  mediaId?: string;
  accept: string;
  onUploaded: (media: { media_id: string; url: string }) => void;
}

export default function MediaUploader({
  postId,
  mediaId,
  accept,
  onUploaded,
}: Props) {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!postId) {
      toast.error("Save draft first");

      return;
    }

    try {
      setUploading(true);

      const response = mediaId
        ? await mediaService.updateMedia(mediaId, file)
        : await mediaService.uploadMedia(postId, file);

      onUploaded({
        media_id: response.media_id ?? mediaId!,
        url: response.url,
      });

      toast.success(mediaId ? "Media updated" : "Upload successful");
    } catch {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <Box>
      {!postId && (
        <Alert severity="warning">
          Save draft first before uploading media.
        </Alert>
      )}

      <Button
        component="label"
        variant="contained"
        disabled={!postId || uploading}
      >
        {uploading ? (
          <CircularProgress size={20} />
        ) : mediaId ? (
          "Replace Media"
        ) : (
          "Upload Media"
        )}

        <input hidden type="file" accept={accept} onChange={handleUpload} />
      </Button>
    </Box>
  );
}
