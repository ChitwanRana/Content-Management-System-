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

import { Warning, Block } from "@mui/icons-material";

import { useState } from "react";

import { adminService } from "../../services/adminService";
import { VIOLATION_TYPE_OPTIONS } from "../../types/admin.types";
import type { ViolationType } from "../../types/admin.types";

interface SuspendUserDialogProps {
  open: boolean;
  onClose: () => void;
  userId: string;
  userName: string;
  onComplete: () => void;
}

export default function SuspendUserDialog({
  open,
  onClose,
  userId,
  userName,
  onComplete,
}: SuspendUserDialogProps) {
  const theme = useTheme();
  const [reason, setReason] = useState("");
  const [violationType, setViolationType] = useState<ViolationType>("NONE");
  const [hours, setHours] = useState(24);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await adminService.suspendUser(userId, {
        reason,
        violation_type: violationType,
        hours,
      });
      setReason("");
      setViolationType("NONE");
      setHours(24);
      onComplete();
      onClose();
    } catch (error) {
      console.error("Failed to suspend user:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar sx={{ bgcolor: theme.palette.warning.main }}>
            <Block />
          </Avatar>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Suspend User
          </Typography>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ pt: 2, display: "flex", flexDirection: "column", gap: 2.5 }}>
          <Alert severity="warning" icon={<Warning />}>
            You are about to suspend <strong>{userName}</strong>. They will not be able to access the platform.
          </Alert>

          <TextField
            label="Reason for Suspension"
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

          <TextField
            label="Suspension Duration (Hours)"
            type="number"
            fullWidth
            value={hours}
            onChange={(e) => setHours(parseInt(e.target.value, 10))}
            slotProps={{ htmlInput: { min: 1 } }}
            helperText="Default is 24 hours"
            required
          />
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          variant="contained"
          color="warning"
          onClick={handleSubmit}
          disabled={!reason || loading}
          startIcon={<Block />}
        >
          Suspend User
        </Button>
      </DialogActions>
    </Dialog>
  );
}