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
} from "@mui/icons-material";
import { adminService } from "../../services/adminService";
import type { AdminReport } from "../../types/admin.types";

export default function ReportsPage() {
  const theme = useTheme();
  const [reports, setReports] = useState<AdminReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionDialogOpen, setActionDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<AdminReport | null>(null);
  const [actionType, setActionType] = useState<"dismiss" | "resolve">("dismiss");
  const [reason, setReason] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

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
    </Box>
  );
}
