import { useEffect, useState, useCallback } from "react";
import {
  Box,
  Typography,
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
  IconButton,
} from "@mui/material";
import {
  Delete,
  Block,
  CheckCircle,
  Cancel,
  AdminPanelSettings,
  Schedule,
  ContentCopy,
} from "@mui/icons-material";
import PageHeader from "../../components/ui/PageHeader";
import AdminCard from "../../components/ui/AdminCard";
import EmptyState from "../../components/ui/EmptyState";
import { adminService } from "../../services/adminService";
import toast from "react-hot-toast";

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
      <PageHeader
        title="Audit Logs"
        subtitle={`${auditLogs.length} entries`}
        description="Complete trail of administrative actions for compliance and accountability. Filter and paginate through the history below."
      />

      {loading ? (
        <Skeleton variant="rounded" height={420} sx={{ borderRadius: 3 }} />
      ) : auditLogs.length === 0 ? (
        <EmptyState
          icon={AdminPanelSettings}
          title="No audit logs found"
          description="Administrative actions will be recorded here as they occur."
        />
      ) : (
        <AdminCard accent={theme.palette.primary.main}>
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
                          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                            <Typography
                              variant="body2"
                              sx={{
                                fontFamily: "monospace",
                                fontSize: "0.75rem",
                                maxWidth: 180,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                              title={log.target_id || "N/A"}
                            >
                              {log.target_id || "N/A"}
                            </Typography>
                            {log.target_id && (
                              <IconButton
                                size="small"
                                onClick={() => {
                                  navigator.clipboard.writeText(log.target_id!);
                                  toast.success("Copied to clipboard");
                                }}
                                sx={{ p: 0.25, ml: 0.5 }}
                              >
                                <ContentCopy sx={{ fontSize: 14 }} />
                              </IconButton>
                            )}
                          </Box>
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
        </AdminCard>
      )}
    </Box>
  );
}