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

import { Warning, Delete } from "@mui/icons-material";

import { useState } from "react";

import { adminService } from "../../services/adminService";
import { VIOLATION_TYPE_OPTIONS } from "../../types/admin.types";
import type { ViolationType } from "../../types/admin.types";

interface DeleteUserDialogProps {
  open: boolean;
  onClose: () => void;
  userId: string;
  userName: string;
  onComplete: () => void;
}

export default function DeleteUserDialog({
  open,
  onClose,
  userId,
  userName,
  onComplete,
}: DeleteUserDialogProps) {
  const theme = useTheme();
  const [reason, setReason] = useState("");
  const [violationType, setViolationType] = useState<ViolationType>("NONE");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await adminService.deleteUser(userId, {
        reason,
        violation_type: violationType,
      });
      setReason("");
      setViolationType("NONE");
      onComplete();
      onClose();
    } catch (error) {
      console.error("Failed to delete user:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar sx={{ bgcolor: theme.palette.error.main }}>
            <Delete />
          </Avatar>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Delete User Permanently
          </Typography>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ pt: 2, display: "flex", flexDirection: "column", gap: 2.5 }}>
          <Alert severity="error" icon={<Warning />}>
            This action <strong>cannot be undone</strong>. All data for <strong>{userName}</strong> will be permanently deleted.
          </Alert>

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
          color="error"
          onClick={handleSubmit}
          disabled={!reason || loading}
          startIcon={<Delete />}
        >
          Delete Permanently
        </Button>
      </DialogActions>
    </Dialog>
  );
}