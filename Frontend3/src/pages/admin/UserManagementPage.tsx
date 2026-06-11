import {
  Box,
  Typography,
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Tooltip,
  useTheme,
  TablePagination,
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
} from "@mui/material";

import { Person, Email, Schedule, Block, Delete } from "@mui/icons-material";

import { useEffect, useState, useCallback } from "react";

import { adminService } from "../../services/adminService";
import type { AdminAuthor, ViolationType } from "../../types/admin.types";
import { VIOLATION_TYPE_OPTIONS } from "../../types/admin.types";

export default function UserManagementPage() {
  const theme = useTheme();
  const [users, setUsers] = useState<AdminAuthor[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [suspendDialogOpen, setSuspendDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<AdminAuthor | null>(null);
  const [reason, setReason] = useState("");
  const [violationType, setViolationType] = useState<ViolationType>("NONE");
  const [suspendHours, setSuspendHours] = useState(24);
  const [actionLoading, setActionLoading] = useState(false);

  const loadUsers = useCallback(async () => {
    try {
      const data = await adminService.getAuthors();
      setUsers(data.filter((user) => user.role === "author"));
    } catch (error) {
      console.error("Failed to load users:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSuspendClick = (user: AdminAuthor) => {
    setSelectedUser(user);
    setSuspendDialogOpen(true);
  };

  const handleDeleteClick = (user: AdminAuthor) => {
    setSelectedUser(user);
    setDeleteDialogOpen(true);
  };

  const handleSuspendConfirm = async () => {
    if (!selectedUser) return;

    setActionLoading(true);
    try {
      await adminService.suspendUser(selectedUser.id, {
        reason,
        violation_type: violationType,
        hours: suspendHours,
      });
      setSuspendDialogOpen(false);
      setReason("");
      setViolationType("NONE");
      setSuspendHours(24);
      loadUsers();
    } catch (error) {
      console.error("Failed to suspend user:", error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedUser) return;

    setActionLoading(true);
    try {
      await adminService.deleteUser(selectedUser.id, {
        reason,
        violation_type: violationType,
      });
      setDeleteDialogOpen(false);
      setReason("");
      setViolationType("NONE");
      loadUsers();
    } catch (error) {
      console.error("Failed to delete user:", error);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <Box>
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          User Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage user accounts, suspensions, and deletions
        </Typography>
      </Box>

      <Card sx={{ borderRadius: 3, border: `1px solid ${theme.palette.divider}` }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>User</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Suspension</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Created At</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((user) => (
                  <TableRow key={user.id} hover>
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <Person sx={{ color: theme.palette.primary.main }} />
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {user.name || "Unknown"}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Email sx={{ fontSize: 18, color: "text.secondary" }} />
                        <Typography variant="body2">{user.email}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      {user.is_suspended ? (
                        <Chip
                          label="Suspended"
                          size="small"
                          color="error"
                          sx={{ fontWeight: 500 }}
                        />
                      ) : user.is_active ? (
                        <Chip
                          label="Active"
                          size="small"
                          color="success"
                          sx={{ fontWeight: 500 }}
                        />
                      ) : (
                        <Chip
                          label="Inactive"
                          size="small"
                          color="default"
                          sx={{ fontWeight: 500 }}
                        />
                      )}
                    </TableCell>
                    <TableCell>
                      {user.suspended_until ? (
                        <Typography variant="body2" color="error">
                          Until {new Date(user.suspended_until).toLocaleDateString()}
                        </Typography>
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          Not suspended
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Schedule sx={{ fontSize: 16, color: "text.secondary" }} />
                        <Typography variant="body2" color="text.secondary">
                          {new Date(user.created_at).toLocaleDateString()}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: "flex", gap: 1 }}>
                        <Tooltip title="Suspend User">
                          <IconButton
                            size="small"
                            color="warning"
                            onClick={() => handleSuspendClick(user)}
                          >
                            <Block />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete User">
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => handleDeleteClick(user)}
                          >
                            <Delete />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={users.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>

      <Dialog open={suspendDialogOpen} onClose={() => setSuspendDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Suspend User</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2, display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              label="Reason"
              multiline
              rows={3}
              fullWidth
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Please provide a reason for suspension..."
            />
            <FormControl fullWidth>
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
              value={suspendHours}
              onChange={(e) => setSuspendHours(parseInt(e.target.value, 10))}
              slotProps={{ htmlInput: { min: 1 } }}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSuspendDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            color="warning"
            onClick={handleSuspendConfirm}
            disabled={!reason || actionLoading}
          >
            Suspend
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Delete User Permanently</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2, display: "flex", flexDirection: "column", gap: 2 }}>
            <Typography variant="body2" color="error">
              Warning: This action cannot be undone. All user data will be permanently deleted.
            </Typography>
            <TextField
              label="Reason"
              multiline
              rows={3}
              fullWidth
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Please provide a reason for deletion..."
            />
            <FormControl fullWidth>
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
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleDeleteConfirm}
            disabled={!reason || actionLoading}
          >
            Delete Permanently
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}