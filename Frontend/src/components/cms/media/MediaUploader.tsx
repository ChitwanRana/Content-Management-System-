import { Button, CircularProgress } from "@mui/material";
import type { ReactNode } from "react";
import { useState } from "react";
import toast from "react-hot-toast";
import { mediaService } from "../../../services/mediaService";

interface Props {
  postId: string | null;
  mediaId?: string;
  accept: string;
  onUploaded: (media: { media_id: string; url: string }) => void;
  variant?: "contained" | "outlined" | "text";
  size?: "small" | "medium" | "large";
  startIcon?: ReactNode;
}

export default function MediaUploader({
  postId,
  mediaId,
  accept,
  onUploaded,
  variant = "contained",
  size = "medium",
  startIcon,
}: Props) {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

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
    <Button
      component="label"
      variant={variant}
      size={size}
      startIcon={uploading ? undefined : startIcon}
      disabled={!postId || uploading}
      sx={{ borderRadius: 2 }}
    >
      {uploading ? (
        <CircularProgress size={18} color="inherit" />
      ) : mediaId ? (
        "Replace"
      ) : (
        "Upload"
      )}
      <input hidden type="file" accept={accept} onChange={handleUpload} />
    </Button>
  );
}
