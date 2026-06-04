import {
  Box,
  Button,
  Alert,
  CircularProgress,
} from "@mui/material";

import {
  useState,
} from "react";

import toast from "react-hot-toast";

import {
  mediaService,
} from "../../../services/mediaService";

interface Props {
  postId: string | null;
  accept: string;
  onUploaded: (
    url: string
  ) => void;
}

export default function MediaUploader({
  postId,
  accept,
  onUploaded,
}: Props) {
  const [
    uploading,
    setUploading,
  ] = useState(false);

  const handleUpload =
    async (
      event: React.ChangeEvent<HTMLInputElement>
    ) => {
      const file =
        event.target.files?.[0];

      if (!file) {
        return;
      }

      if (!postId) {
        toast.error(
          "Save draft first"
        );

        return;
      }

      try {
        setUploading(true);

        const response =
          await mediaService.uploadMedia(
            postId,
            file
          );

        onUploaded(
          response.url
        );

        toast.success(
          "Upload successful"
        );
      } catch {
        toast.error(
          "Upload failed"
        );
      } finally {
        setUploading(false);
      }
    };

  return (
    <Box>
      {!postId && (
        <Alert severity="warning">
          Save draft first
          before uploading
          media.
        </Alert>
      )}

      <Button
        component="label"
        variant="contained"
        disabled={
          !postId ||
          uploading
        }
      >
        {uploading ? (
          <CircularProgress
            size={20}
          />
        ) : (
          "Upload"
        )}

        <input
          hidden
          type="file"
          accept={accept}
          onChange={
            handleUpload
          }
        />
      </Button>
    </Box>
  );
}