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
  Stack,
  Button,
  Tabs,
  Tab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

import {
  Flag,
  Schedule,
  Search,
  CheckCircle,
  Cancel,
  Warning,
  Article,
  Person,
  Comment,
} from "@mui/icons-material";

import { useEffect, useState, useCallback } from "react";

import { adminService } from "../../services/adminService";
import type { AdminReport } from "../../types/admin.types";

export default function ReportsPage() {
  const theme = useTheme();
  const [reports, setReports] = useState<AdminReport[]>([]);
  const [filteredReports, setFilteredReports] = useState<AdminReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState(0);
  const [actionDialogOpen, setActionDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<AdminReport | null>(null);
  const [actionType, setActionType] = useState<"dismiss" | "resolve">("dismiss");
  const [reason, setReason] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  const loadReports = useCallback(async () => {
    try {
      setLoading(true);
      const data = await adminService.getReports();
      setReports(data);
    } catch (error) {
      console.error("Failed to load reports:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  useEffect(() => {
    let filtered = reports;

    if (activeTab === 1) {
      filtered = reports.filter(r => r.status === "PENDING");
    } else if (activeTab === 2) {
      filtered = reports.filter(r => r.status === "RESOLVED");
    } else if (activeTab === 3) {
      filtered = reports.filter(r => r.status === "DISMISSED");
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (report) =>
          report.target_type.toLowerCase().includes(searchQuery.toLowerCase()) ||
          report.violation_type.toLowerCase().includes(searchQuery.toLowerCase()) ||
          report.details?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredReports(filtered);
  }, [searchQuery, reports, activeTab]);

  const handleActionClick = (report: AdminReport, type: "dismiss" | "resolve") => {
    setSelectedReport(report);
    setActionType(type);
    setActionDialogOpen(true);
  };

  const handleActionConfirm = async () => {
    if (!selectedReport) return;

    setActionLoading(true);
    try {
      if (actionType === "dismiss") {
        await adminService.dismissReport(selectedReport.id, { reason });
      } else {
        await adminService.resolveReport(selectedReport.id, { reason });
      }
      setActionDialogOpen(false);
      setReason("");
      loadReports();
    } catch (error) {
      console.error("Failed to process report:", error);
    } finally {
      setActionLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDING":
        return "warning";
      case "RESOLVED":
        return "success";
      case "DISMISSED":
        return "default";
      default:
        return "default";
    }
  };

  const getTargetIcon = (type: string) => {
    switch (type) {
      case "POST":
        return <Article />;
      case "COMMENT":
        return <Comment />;
      case "USER":
        return <Person />;
      default:
        return <Flag />;
    }
  };

  const pendingCount = reports.filter(r => r.status === "PENDING").length;
  const resolvedCount = reports.filter(r => r.status === "RESOLVED").length;
  const dismissedCount = reports.filter(r => r.status === "DISMISSED").length;

  return (
    <Box sx={{ maxWidth: "1400px", mx: "auto" }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
          Reports Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Review and take action on reported content
        </Typography>
      </Box>

      <Card sx={{ mb: 3, borderRadius: 3 }}>
        <CardContent sx={{ p: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 2 }}>
            <Tabs
              value={activeTab}
              onChange={(_e, newValue) => setActiveTab(newValue)}
              sx={{ borderBottom: 1, borderColor: "divider" }}
            >
              <Tab label={`All (${reports.length})`} />
              <Tab label={`Pending (${pendingCount})`} />
              <Tab label={`Resolved (${resolvedCount})`} />
              <Tab label={`Dismissed (${dismissedCount})`} />
            </Tabs>

            <TextField
              placeholder="Search reports..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              size="small"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ minWidth: 300 }}
            />
          </Box>
        </CardContent>
      </Card>

      {loading ? (
        <Typography>Loading...</Typography>
      ) : (
        <Grid container spacing={3}>
          {filteredReports.map((report) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={report.id}>
              <Card
                sx={{
                  borderRadius: 3,
                  border: `1px solid ${theme.palette.divider}`,
                  transition: "all 0.3s",
                  height: "100%",
                  "&:hover": {
                    borderColor: theme.palette.primary.main,
                    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                    <Avatar
                      sx={{
                        bgcolor: alpha(
                          report.status === "PENDING"
                            ? theme.palette.warning.main
                            : report.status === "RESOLVED"
                            ? theme.palette.success.main
                            : theme.palette.grey[500],
                          0.1
                        ),
                        color:
                          report.status === "PENDING"
                            ? theme.palette.warning.main
                            : report.status === "RESOLVED"
                            ? theme.palette.success.main
                            : theme.palette.grey[500],
                      }}
                    >
                      {getTargetIcon(report.target_type)}
                    </Avatar>
                    <Chip
                      label={report.status}
                      size="small"
                      color={getStatusColor(report.status)}
                      sx={{ fontWeight: 600 }}
                    />
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                        {report.target_type}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        reported
                      </Typography>
                    </Box>
                    <Chip
                      label={report.violation_type.replace(/_/g, " ")}
                      size="small"
                      variant="outlined"
                      color="error"
                      icon={<Warning />}
                      sx={{ fontWeight: 600 }}
                    />
                  </Box>

                  {report.details && (
                    <Box
                      sx={{
                        p: 1.5,
                        bgcolor: theme.palette.background.default,
                        borderRadius: 2,
                        mb: 2,
                      }}
                    >
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                        }}
                      >
                        {report.details}
                      </Typography>
                    </Box>
                  )}

                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: "text.secondary", mb: 2 }}>
                    <Schedule sx={{ fontSize: 16 }} />
                    <Typography variant="caption">
                      {new Date(report.created_at).toLocaleDateString()}
                    </Typography>
                  </Box>

                  {report.status === "PENDING" && (
                    <Stack direction="row" spacing={1}>
                      <Button
                        fullWidth
                        size="small"
                        variant="outlined"
                        color="primary"
                        onClick={() => handleActionClick(report, "dismiss")}
                        startIcon={<Cancel />}
                      >
                        Dismiss
                      </Button>
                      <Button
                        fullWidth
                        size="small"
                        variant="contained"
                        color="success"
                        onClick={() => handleActionClick(report, "resolve")}
                        startIcon={<CheckCircle />}
                      >
                        Resolve
                      </Button>
                    </Stack>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog open={actionDialogOpen} onClose={() => setActionDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Avatar sx={{ bgcolor: actionType === "dismiss" ? theme.palette.grey[500] : theme.palette.success.main }}>
              {actionType === "dismiss" ? <Cancel /> : <CheckCircle />}
            </Avatar>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {actionType === "dismiss" ? "Dismiss Report" : "Resolve Report"}
            </Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <TextField
              label="Reason"
              multiline
              rows={3}
              fullWidth
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Please provide a reason for this action..."
              required
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setActionDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            color={actionType === "dismiss" ? "primary" : "success"}
            onClick={handleActionConfirm}
            disabled={!reason || actionLoading}
          >
            {actionType === "dismiss" ? "Dismiss" : "Resolve"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}