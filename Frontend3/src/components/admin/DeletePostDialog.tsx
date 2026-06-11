import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Box,
  Typography,
  Alert,
  Avatar,
  useTheme,
} from "@mui/material";

import { Warning, Delete, Restore } from "@mui/icons-material";

import { useState } from "react";

import { adminService } from "../../services/adminService";
import { VIOLATION_TYPE_OPTIONS } from "../../types/admin.types";
import type { ViolationType } from "../../types/admin.types";

interface DeletePostDialogProps {
  open: boolean;
  onClose: () => void;
  postId: string;
  postTitle: string;
  deleteType: "soft" | "hard";
  onComplete: () => void;
}

export default function DeletePostDialog({
  open,
  onClose,
  postId,
  postTitle,
  deleteType,
  onComplete,
}: DeletePostDialogProps) {
  const theme = useTheme();
  const [reason, setReason] = useState("");
  const [violationType, setViolationType] = useState<ViolationType>("NONE");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (deleteType === "soft") {
        await adminService.softDeletePost(postId, {
          reason,
          violation_type: violationType,
        });
      } else {
        await adminService.hardDeletePost(postId, {
          reason,
          violation_type: violationType,
        });
      }
      setReason("");
      setViolationType("NONE");
      onComplete();
      onClose();
    } catch (error) {
      console.error("Failed to delete post:", error);
    } finally {
      setLoading(false);
    }
  };

  const isSoftDelete = deleteType === "soft";

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar sx={{ bgcolor: isSoftDelete ? theme.palette.warning.main : theme.palette.error.main }}>
            {isSoftDelete ? <Restore /> : <Delete />}
          </Avatar>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {isSoftDelete ? "Soft Delete Post" : "Permanently Delete Post"}
          </Typography>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ pt: 2, display: "flex", flexDirection: "column", gap: 2.5 }}>
          <Alert severity={isSoftDelete ? "warning" : "error"} icon={<Warning />}>
            {isSoftDelete ? (
              <>
                This post will be marked as deleted. It can be restored later if needed.
              </>
            ) : (
              <>
                This action <strong>cannot be undone</strong>. The post will be permanently removed.
              </>
            )}
          </Alert>

          <Box sx={{ p: 2, bgcolor: theme.palette.background.default, borderRadius: 2 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
              Post Title:
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {postTitle}
            </Typography>
          </Box>

          <TextField
            label="Reason for Deletion"
            multiline
            rows={3}
            fullWidth
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Please provide a detailed reason..."
            required
          />

          <FormControl fullWidth required>
            <InputLabel>Violation Type</InputLabel>
            <Select
              value={violationType}
              label="Violation Type"
              onChange={(e) => setViolationType(e.target.value as ViolationType)}
            >
              {VIOLATION_TYPE_OPTIONS.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          variant="contained"
          color={isSoftDelete ? "warning" : "error"}
          onClick={handleSubmit}
          disabled={!reason || loading}
          startIcon={isSoftDelete ? <Restore /> : <Delete />}
        >
          {isSoftDelete ? "Soft Delete" : "Delete Permanently"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}