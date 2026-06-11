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
  useTheme,
  TablePagination,
  TextField,
  MenuItem,
  Grid,
} from "@mui/material";

import { History, Schedule } from "@mui/icons-material";

import { useEffect, useState, useCallback } from "react";

import { adminService } from "../../services/adminService";
import type { AuditLog, ViolationType } from "../../types/admin.types";
import { VIOLATION_TYPE_OPTIONS } from "../../types/admin.types";

export default function AuditLogsPage() {
  const theme = useTheme();
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [actionFilter, setActionFilter] = useState("");
  const [violationFilter, setViolationFilter] = useState<ViolationType | "">("");

  const loadAuditLogs = useCallback(async () => {
    try {
      setLoading(true);
      const params: Record<string, string | number | undefined> = {};
      if (actionFilter) params.action_filter = actionFilter;
      if (violationFilter) params.violation_filter = violationFilter;
      const data = await adminService.getAuditLogs(params);
      setAuditLogs(data);
    } catch (error) {
      console.error("Failed to load audit logs:", error);
    } finally {
      setLoading(false);
    }
  }, [actionFilter, violationFilter]);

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
          Audit Logs
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Track all administrative actions and compliance trail
        </Typography>
      </Box>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <TextField
            select
            fullWidth
            label="Filter by Action"
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
          >
            <MenuItem value="">All Actions</MenuItem>
            <MenuItem value="POST_SOFT_DELETED">Soft Delete Post</MenuItem>
            <MenuItem value="POST_HARD_DELETED">Hard Delete Post</MenuItem>
            <MenuItem value="COMMENT_DELETED">Delete Comment</MenuItem>
            <MenuItem value="USER_SUSPENDED">Suspend User</MenuItem>
            <MenuItem value="USER_DELETED">Delete User</MenuItem>
            <MenuItem value="REPORT_DISMISSED">Dismiss Report</MenuItem>
            <MenuItem value="REPORT_RESOLVED">Resolve Report</MenuItem>
          </TextField>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <TextField
            select
            fullWidth
            label="Filter by Violation"
            value={violationFilter}
            onChange={(e) => setViolationFilter(e.target.value as ViolationType | "")}
          >
            <MenuItem value="">All Violations</MenuItem>
            {VIOLATION_TYPE_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
      </Grid>

      <Card sx={{ borderRadius: 3, border: `1px solid ${theme.palette.divider}` }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Action</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Target Type</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Violation Type</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Target ID</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Timestamp</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {auditLogs
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((log) => (
                  <TableRow key={log.id} hover>
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <History sx={{ color: theme.palette.primary.main, fontSize: 18 }} />
                        <Chip
                          label={log.action.replace(/_/g, " ")}
                          size="small"
                          color={getActionColor(log.action)}
                          sx={{ fontWeight: 500 }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{log.target_type}</Typography>
                    </TableCell>
                    <TableCell>
                      {log.violation_type ? (
                        <Typography variant="body2">
                          {log.violation_type.replace(/_/g, " ")}
                        </Typography>
                      ) : (
                        <Typography variant="body2" color="text.secondary">
                          N/A
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontFamily: "monospace" }}>
                        {log.target_id ? log.target_id.substring(0, 8) + "..." : "N/A"}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Schedule sx={{ fontSize: 16, color: "text.secondary" }} />
                        <Typography variant="body2" color="text.secondary">
                          {new Date(log.created_at).toLocaleString()}
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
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
        />
      </Card>
    </Box>
  );
}