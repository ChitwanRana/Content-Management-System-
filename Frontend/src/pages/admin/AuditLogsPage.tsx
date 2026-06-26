import { useEffect, useState, useCallback } from "react";
import {
  Box,
  Typography,
  Card,
  Chip,
  useTheme,
  alpha,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Skeleton,
} from "@mui/material";
import {
  Delete,
  Block,
  CheckCircle,
  Cancel,
  AdminPanelSettings,
  Schedule,
} from "@mui/icons-material";
import { adminService } from "../../services/adminService";
import type { AuditLog } from "../../types/admin.types";

export default function AuditLogsPage() {
  const theme = useTheme();
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const loadAuditLogs = useCallback(async () => {
    try {
      const data = await adminService.getAuditLogs();
      setAuditLogs(data);
    } catch (error) {
      console.error("Failed to load audit logs:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAuditLogs();
  }, [loadAuditLogs]);

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const getActionColor = (action: string) => {
    if (action.includes("DELETE")) return "error";
    if (action.includes("SUSPEND")) return "warning";
    if (action.includes("RESOLVE") || action.includes("DISMISS")) return "success";
    return "primary";
  };

  const getActionIcon = (action: string) => {
    if (action.includes("DELETE")) return Delete;
    if (action.includes("SUSPEND")) return Block;
    if (action.includes("RESOLVE")) return CheckCircle;
    if (action.includes("DISMISS")) return Cancel;
    return AdminPanelSettings;
  };

  const getActionLabel = (action: string) => {
    return action.replace(/_/g, " ");
  };

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
          Audit Logs
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Track all administrative actions and compliance trail
        </Typography>
      </Box>

      {loading ? (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          <Skeleton variant="rounded" height={400} sx={{ borderRadius: 2 }} />
        </Box>
      ) : auditLogs.length === 0 ? (
        <Card sx={{ borderRadius: 2, border: `1px solid ${theme.palette.divider}` }}>
          <Box sx={{ p: 4, textAlign: "center" }}>
            <AdminPanelSettings sx={{ fontSize: 48, color: "text.secondary", mb: 1.5 }} />
            <Typography variant="h6" color="text.secondary">
              No audit logs found
            </Typography>
          </Box>
        </Card>
      ) : (
        <Card sx={{ borderRadius: 2, border: `1px solid ${theme.palette.divider}` }}>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem" }}>Action</TableCell>
                  <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem" }}>Target</TableCell>
                  <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem" }}>Violation Type</TableCell>
                  <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem" }}>Target ID</TableCell>
                  <TableCell sx={{ fontWeight: 600, fontSize: "0.75rem" }}>Timestamp</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {auditLogs
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((log) => {
                    const ActionIcon = getActionIcon(log.action);
                    const actionColor = getActionColor(log.action);

                    return (
                      <TableRow key={log.id} hover>
                        <TableCell>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <Box
                              sx={{
                                p: 0.75,
                                borderRadius: 1,
                                bgcolor: alpha(
                                  actionColor === "error"
                                    ? theme.palette.error.main
                                    : actionColor === "warning"
                                    ? theme.palette.warning.main
                                    : actionColor === "success"
                                    ? theme.palette.success.main
                                    : theme.palette.primary.main,
                                  0.1
                                ),
                                color:
                                  actionColor === "error"
                                    ? theme.palette.error.main
                                    : actionColor === "warning"
                                    ? theme.palette.warning.main
                                    : actionColor === "success"
                                    ? theme.palette.success.main
                                    : theme.palette.primary.main,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <ActionIcon sx={{ fontSize: 16 }} />
                            </Box>
                            <Chip
                              label={getActionLabel(log.action)}
                              size="small"
                              sx={{ height: 22, fontSize: "0.7rem", fontWeight: 500 }}
                            />
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={log.target_type}
                            size="small"
                            variant="outlined"
                            sx={{ height: 22, fontSize: "0.7rem" }}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontSize: "0.8125rem" }}>
                            {log.violation_type ? log.violation_type.replace(/_/g, " ") : "N/A"}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontFamily: "monospace", fontSize: "0.75rem" }}>
                            {log.target_id ? log.target_id.substring(0, 8) + "..." : "N/A"}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                            <Schedule sx={{ fontSize: 14, color: "text.secondary" }} />
                            <Typography variant="caption" color="text.secondary">
                              {new Date(log.created_at).toLocaleDateString()} {new Date(log.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                            </Typography>
                          </Box>
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25, 50]}
            component="div"
            count={auditLogs.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            sx={{ borderTop: `1px solid ${theme.palette.divider}` }}
          />
        </Card>
      )}
    </Box>
  );
}