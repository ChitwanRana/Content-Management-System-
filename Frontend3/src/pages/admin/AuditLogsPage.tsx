import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Chip,
  useTheme,
  TextField,
  InputAdornment,
  Grid,
  alpha,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  MenuItem,
  TablePagination,
} from "@mui/material";

import {
  Schedule,
  Search,
  Delete,
  Block,
  CheckCircle,
  Cancel,
  AdminPanelSettings,
} from "@mui/icons-material";

import { useEffect, useState, useCallback } from "react";

import { adminService } from "../../services/adminService";
import type { AuditLog, ViolationType } from "../../types/admin.types";
import { VIOLATION_TYPE_OPTIONS } from "../../types/admin.types";

export default function AuditLogsPage() {
  const theme = useTheme();
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [filteredLogs, setFilteredLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [actionFilter, setActionFilter] = useState("");
  const [violationFilter, setViolationFilter] = useState<ViolationType | "">("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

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

  useEffect(() => {
    let filtered = auditLogs;

    if (searchQuery) {
      filtered = filtered.filter(
        (log) =>
          log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
          log.target_type.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredLogs(filtered);
  }, [searchQuery, auditLogs]);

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
    if (action.includes("DELETE")) return <Delete />;
    if (action.includes("SUSPEND")) return <Block />;
    if (action.includes("RESOLVE")) return <CheckCircle />;
    if (action.includes("DISMISS")) return <Cancel />;
    return <AdminPanelSettings />;
  };

  const getActionLabel = (action: string) => {
    return action.replace(/_/g, " ");
  };

  return (
    <Box sx={{ maxWidth: "1400px", mx: "auto" }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
          Audit Logs
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Track all administrative actions and compliance trail
        </Typography>
      </Box>

      <Card sx={{ mb: 3, borderRadius: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField
                placeholder="Search logs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search />
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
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
            <Grid size={{ xs: 12, md: 4 }}>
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
        </CardContent>
      </Card>

      {loading ? (
        <Typography>Loading...</Typography>
      ) : (
        <Card sx={{ borderRadius: 3 }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>Action</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Target</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Violation Type</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Target ID</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Timestamp</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredLogs
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((log) => (
                    <TableRow key={log.id} hover>
                      <TableCell>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                          <Avatar
                            sx={{
                              bgcolor: alpha(
                                getActionColor(log.action) === "error"
                                  ? theme.palette.error.main
                                  : getActionColor(log.action) === "warning"
                                  ? theme.palette.warning.main
                                  : getActionColor(log.action) === "success"
                                  ? theme.palette.success.main
                                  : theme.palette.primary.main,
                                0.1
                              ),
                              color:
                                getActionColor(log.action) === "error"
                                  ? theme.palette.error.main
                                  : getActionColor(log.action) === "warning"
                                  ? theme.palette.warning.main
                                  : getActionColor(log.action) === "success"
                                  ? theme.palette.success.main
                                  : theme.palette.primary.main,
                              width: 36,
                              height: 36,
                            }}
                          >
                            {getActionIcon(log.action)}
                          </Avatar>
                          <Chip
                            label={getActionLabel(log.action)}
                            size="small"
                            color={getActionColor(log.action)}
                            sx={{ fontWeight: 600 }}
                          />
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={log.target_type}
                          size="small"
                          variant="outlined"
                          sx={{ fontWeight: 600 }}
                        />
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
            count={filteredLogs.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Card>
      )}
    </Box>
  );
}