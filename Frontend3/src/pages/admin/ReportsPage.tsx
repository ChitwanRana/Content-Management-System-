import { useEffect, useState, useCallback } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Chip,
  Button,
  useTheme,
  alpha,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Skeleton,
  Divider,
  Grid,
  IconButton,
  Collapse,
  Paper,
} from "@mui/material";
import {
  Flag,
  Article,
  Comment,
  Person,
  CheckCircle,
  Cancel,
  Warning,
  Schedule,
  ExpandMore,
  ExpandLess,
  Visibility,
  Email,
  OpenInNew,
} from "@mui/icons-material";
import { adminService } from "../../services/adminService";
import type { AdminReport, ReportedContent } from "../../types/admin.types";

export default function ReportsPage() {
  const theme = useTheme();
  const [reports, setReports] = useState<AdminReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionDialogOpen, setActionDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<AdminReport | null>(null);
  const [actionType, setActionType] = useState<"dismiss" | "resolve">("dismiss");
  const [reason, setReason] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [expandedReports, setExpandedReports] = useState<Set<string>>(new Set());
  const [contentDialogOpen, setContentDialogOpen] = useState(false);
  const [contentLoading, setContentLoading] = useState(false);
  const [reportedContent, setReportedContent] = useState<ReportedContent | null>(null);

  const loadReports = useCallback(async () => {
    try {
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

  const toggleReportExpand = (reportId: string) => {
    setExpandedReports((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(reportId)) {
        newSet.delete(reportId);
      } else {
        newSet.add(reportId);
      }
      return newSet;
    });
  };

  const handleViewContent = async (report: AdminReport) => {
    setContentLoading(true);
    setContentDialogOpen(true);
    try {
      const content = await adminService.getReportedContent(report.target_type, report.target_id);
      setReportedContent(content);
    } catch (error) {
      console.error("Failed to load reported content:", error);
      setReportedContent(null);
    } finally {
      setContentLoading(false);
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
        return Article;
      case "COMMENT":
        return Comment;
      case "USER":
        return Person;
      default:
        return Flag;
    }
  };

  return (
    <Box sx={{ maxWidth: 1400, mx: "auto" }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
          Reports Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Review and take action on reported content
        </Typography>
      </Box>

      {loading ? (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" height={140} sx={{ borderRadius: 3 }} />
          ))}
        </Box>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {reports.map((report) => {
            const TargetIcon = getTargetIcon(report.target_type);
            const isExpanded = expandedReports.has(report.id);
            return (
              <Card
                key={report.id}
                sx={{
                  borderRadius: 3,
                  border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    borderColor: theme.palette.primary.main,
                    boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.1)}`,
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <Box sx={{ display: "flex", gap: 2, flex: 1 }}>
                      <Avatar
                        sx={{
                          width: 48,
                          height: 48,
                          bgcolor: alpha(theme.palette.warning.main, 0.1),
                          color: theme.palette.warning.main,
                        }}
                      >
                        <TargetIcon />
                      </Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                          <Typography variant="h6" sx={{ fontWeight: 700 }}>
                            {report.target_type}
                          </Typography>
                          <Chip
                            size="small"
                            label={report.status}
                            color={getStatusColor(report.status)}
                            sx={{ fontWeight: 600 }}
                          />
                        </Box>
                        <Chip
                          size="small"
                          icon={<Warning />}
                          label={report.violation_type.replace(/_/g, " ")}
                          color="error"
                          variant="outlined"
                          sx={{ fontWeight: 600, mb: 1 }}
                        />
                        {report.details && (
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            {report.details}
                          </Typography>
                        )}
                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                          <Schedule sx={{ fontSize: 16, color: "text.secondary" }} />
                          <Typography variant="caption" color="text.secondary">
                            {new Date(report.created_at).toLocaleDateString()}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                    {report.status === "PENDING" && (
                      <Box sx={{ display: "flex", gap: 1 }}>
                        <Button
                          size="small"
                          variant="outlined"
                          color="primary"
                          startIcon={<Cancel />}
                          onClick={() => handleActionClick(report, "dismiss")}
                        >
                          Dismiss
                        </Button>
                        <Button
                          size="small"
                          variant="contained"
                          color="success"
                          startIcon={<CheckCircle />}
                          onClick={() => handleActionClick(report, "resolve")}
                        >
                          Resolve
                        </Button>
                      </Box>
                    )}
                  </Box>

                  <Box sx={{ mt: 2 }}>
                    <Button
                      size="small"
                      onClick={() => toggleReportExpand(report.id)}
                      endIcon={isExpanded ? <ExpandLess /> : <ExpandMore />}
                      sx={{ textTransform: "none" }}
                    >
                      {isExpanded ? "Hide Details" : "View Details"}
                    </Button>
                  </Box>

                  <Collapse in={isExpanded}>
                    <Divider sx={{ my: 2 }} />
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <Paper sx={{ p: 2, bgcolor: alpha(theme.palette.primary.main, 0.05), borderRadius: 2 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, display: "flex", alignItems: "center", gap: 0.5 }}>
                            <Person sx={{ fontSize: 18 }} />
                            Reporter
                          </Typography>
                          {report.reporter ? (
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                              <Typography variant="body2">
                                <strong>{report.reporter.name || "Unknown"}</strong>
                              </Typography>
                              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                                <Email sx={{ fontSize: 14, color: "text.secondary" }} />
                                <Typography variant="caption" color="text.secondary">
                                  {report.reporter.email}
                                </Typography>
                              </Box>
                            </Box>
                          ) : (
                            <Typography variant="body2" color="text.secondary">
                              Not available
                            </Typography>
                          )}
                        </Paper>
                      </Grid>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <Paper sx={{ p: 2, bgcolor: alpha(theme.palette.error.main, 0.05), borderRadius: 2 }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, display: "flex", alignItems: "center", gap: 0.5 }}>
                            <Warning sx={{ fontSize: 18 }} />
                            Reported User
                          </Typography>
                          {report.reported_user ? (
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                              <Typography variant="body2">
                                <strong>{report.reported_user.name || "Unknown"}</strong>
                              </Typography>
                              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                                <Email sx={{ fontSize: 14, color: "text.secondary" }} />
                                <Typography variant="caption" color="text.secondary">
                                  {report.reported_user.email}
                                </Typography>
                              </Box>
                            </Box>
                          ) : (
                            <Typography variant="body2" color="text.secondary">
                              Not available
                            </Typography>
                          )}
                        </Paper>
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<Visibility />}
                          endIcon={<OpenInNew />}
                          onClick={() => handleViewContent(report)}
                        >
                          View Reported Content
                        </Button>
                      </Grid>
                    </Grid>
                  </Collapse>
                </CardContent>
              </Card>
            );
          })}
        </Box>
      )}

      {/* Action Dialog */}
      <Dialog open={actionDialogOpen} onClose={() => { setActionDialogOpen(false); setReason(""); }} maxWidth="sm" fullWidth>
        <DialogTitle>
          {actionType === "dismiss" ? "Dismiss Report" : "Resolve Report"}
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
              placeholder="Enter reason for this action..."
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setActionDialogOpen(false); setReason(""); }}>Cancel</Button>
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

      {/* View Content Dialog */}
      <Dialog open={contentDialogOpen} onClose={() => { setContentDialogOpen(false); setReportedContent(null); }} maxWidth="md" fullWidth>
        <DialogTitle>Reported Content</DialogTitle>
        <DialogContent>
          {contentLoading ? (
            <Box sx={{ pt: 2 }}>
              <Skeleton variant="text" height={40} />
              <Skeleton variant="text" height={80} />
              <Skeleton variant="text" height={40} />
            </Box>
          ) : reportedContent ? (
            <Box sx={{ pt: 2 }}>
              <Box sx={{ mb: 2 }}>
                <Chip
                  label={reportedContent.type}
                  color="primary"
                  sx={{ fontWeight: 600 }}
                />
              </Box>

              {reportedContent.type === "POST" && (
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {reportedContent.title}
                    </Typography>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="caption" color="text.secondary">
                      Author
                    </Typography>
                    <Typography variant="body1">
                      {reportedContent.author?.name || reportedContent.author?.email || "Unknown"}
                    </Typography>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="caption" color="text.secondary">
                      Status
                    </Typography>
                    <Box sx={{ display: "flex", gap: 1, mt: 0.5 }}>
                      <Chip size="small" label={reportedContent.status} />
                      {reportedContent.is_deleted && (
                        <Chip size="small" label="Deleted" color="error" />
                      )}
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="caption" color="text.secondary">
                      Created
                    </Typography>
                    <Typography variant="body2">
                      {new Date(reportedContent.created_at).toLocaleString()}
                    </Typography>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="caption" color="text.secondary">
                      Post ID
                    </Typography>
                    <Typography variant="body2" sx={{ fontFamily: "monospace", fontSize: "0.75rem" }}>
                      {reportedContent.id}
                    </Typography>
                  </Grid>
                  {reportedContent.categories && reportedContent.categories.length > 0 && (
                    <Grid size={{ xs: 12 }}>
                      <Typography variant="caption" color="text.secondary">
                        Categories
                      </Typography>
                      <Box sx={{ display: "flex", gap: 0.5, mt: 0.5, flexWrap: "wrap" }}>
                        {reportedContent.categories.map((cat) => (
                          <Chip key={cat.id} size="small" label={cat.name} variant="outlined" />
                        ))}
                      </Box>
                    </Grid>
                  )}
                </Grid>
              )}

              {reportedContent.type === "COMMENT" && (
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12 }}>
                    <Typography variant="caption" color="text.secondary">
                      Comment Content
                    </Typography>
                    <Paper sx={{ p: 2, mt: 1, bgcolor: alpha(theme.palette.divider, 0.1) }}>
                      <Typography variant="body1">
                        {typeof reportedContent.content === "string"
                          ? reportedContent.content
                          : JSON.stringify(reportedContent.content, null, 2)}
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="caption" color="text.secondary">
                      Author
                    </Typography>
                    <Typography variant="body1">
                      {reportedContent.author?.name || reportedContent.author?.email || "Unknown"}
                    </Typography>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="caption" color="text.secondary">
                      Created
                    </Typography>
                    <Typography variant="body2">
                      {new Date(reportedContent.created_at).toLocaleString()}
                    </Typography>
                  </Grid>
                  {reportedContent.post_title && (
                    <Grid size={{ xs: 12 }}>
                      <Typography variant="caption" color="text.secondary">
                        On Post
                      </Typography>
                      <Typography variant="body2">{reportedContent.post_title}</Typography>
                    </Grid>
                  )}
                </Grid>
              )}

              {reportedContent.type === "USER" && (
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="caption" color="text.secondary">
                      Name
                    </Typography>
                    <Typography variant="body1">
                      {reportedContent.name || "N/A"}
                    </Typography>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="caption" color="text.secondary">
                      Email
                    </Typography>
                    <Typography variant="body1">{reportedContent.email}</Typography>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="caption" color="text.secondary">
                      Role
                    </Typography>
                    <Chip size="small" label={reportedContent.role || "author"} />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <Typography variant="caption" color="text.secondary">
                      Status
                    </Typography>
                    <Box sx={{ display: "flex", gap: 1, mt: 0.5 }}>
                      <Chip
                        size="small"
                        label={reportedContent.is_active ? "Active" : "Inactive"}
                        color={reportedContent.is_active ? "success" : "default"}
                      />
                      {reportedContent.is_suspended && (
                        <Chip size="small" label="Suspended" color="error" />
                      )}
                    </Box>
                  </Grid>
                  {reportedContent.suspended_until && (
                    <Grid size={{ xs: 12 }}>
                      <Typography variant="caption" color="error.main">
                        Suspended until: {new Date(reportedContent.suspended_until).toLocaleString()}
                      </Typography>
                    </Grid>
                  )}
                </Grid>
              )}
            </Box>
          ) : (
            <Box sx={{ pt: 2, textAlign: "center" }}>
              <Typography color="error">Failed to load reported content</Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setContentDialogOpen(false); setReportedContent(null); }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
