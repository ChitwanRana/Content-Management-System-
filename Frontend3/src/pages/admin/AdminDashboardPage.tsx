import {
  Box,
  Grid,
  Typography,
  useTheme,
  Card,
  CardContent,
  LinearProgress,
  Stack,
  Avatar,
  Chip,
  IconButton,
  Paper,
  alpha,
  Button,
} from "@mui/material";

import {
  People,
  Article,
  Flag,
  History,
  TrendingUp,
  TrendingDown,
  MoreVert,
  ArrowForward,
  Shield,
  Warning,
  CheckCircle,
  Schedule,
} from "@mui/icons-material";

import { useEffect, useState, useCallback } from "react";

import { useNavigate } from "react-router-dom";

import { adminService } from "../../services/adminService";
import type { DashboardStats, AdminReport, AdminPost } from "../../types/admin.types";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: number;
  color: string;
  gradient: string;
  onClick?: () => void;
}

function StatCard({ title, value, icon, trend, color, gradient, onClick }: StatCardProps) {

  return (
    <Card
      onClick={onClick}
      sx={{
        height: "100%",
        background: gradient,
        borderRadius: 4,
        border: `1px solid ${alpha(color, 0.2)}`,
        cursor: onClick ? "pointer" : "default",
        transition: "all 0.3s ease",
        position: "relative",
        overflow: "hidden",
        "&:hover": onClick ? {
          transform: "translateY(-4px)",
          boxShadow: `0 12px 28px ${alpha(color, 0.3)}`,
        } : {},
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          right: 0,
          width: "150px",
          height: "150px",
          background: alpha("#fff", 0.1),
          borderRadius: "50%",
          transform: "translate(50%, -50%)",
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <Box>
            <Typography
              variant="body2"
              sx={{
                color: alpha("#fff", 0.9),
                fontWeight: 500,
                mb: 1,
                textTransform: "uppercase",
                letterSpacing: 1,
              }}
            >
              {title}
            </Typography>
            <Typography
              variant="h3"
              sx={{
                color: "#fff",
                fontWeight: 800,
                mb: 1,
              }}
            >
              {value}
            </Typography>
            {trend !== undefined && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                {trend > 0 ? (
                  <TrendingUp sx={{ fontSize: 16, color: alpha("#fff", 0.9) }} />
                ) : (
                  <TrendingDown sx={{ fontSize: 16, color: alpha("#fff", 0.9) }} />
                )}
                <Typography variant="caption" sx={{ color: alpha("#fff", 0.9) }}>
                  {Math.abs(trend)}% from last week
                </Typography>
              </Box>
            )}
          </Box>
          <Box
            sx={{
              p: 1.5,
              borderRadius: 3,
              background: alpha("#fff", 0.2),
              backdropFilter: "blur(10px)",
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export default function AdminDashboardPage() {
  const theme = useTheme();
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentReports, setRecentReports] = useState<AdminReport[]>([]);
  const [recentPosts, setRecentPosts] = useState<AdminPost[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    try {
      const [statsData, reportsData, postsData] = await Promise.all([
        adminService.getDashboardStats(),
        adminService.getReports(),
        adminService.getPosts(),
      ]);
      setStats(statsData);
      setRecentReports(reportsData.slice(0, 5));
      setRecentPosts(postsData.filter(p => !p.is_deleted).slice(0, 5));
    } catch (error) {
      console.error("Failed to load dashboard data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) {
    return (
      <Box sx={{ p: 3 }}>
        <LinearProgress />
      </Box>
    );
  }

  const getReportStatusColor = (status: string) => {
    switch (status) {
      case "PENDING":
        return "warning";
      case "RESOLVED":
        return "success";
      default:
        return "default";
    }
  };

  return (
    <Box sx={{ maxWidth: "1400px", mx: "auto" }}>
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
          <Shield sx={{ fontSize: 40, color: theme.palette.primary.main }} />
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 800 }}>
              Admin Dashboard
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Welcome back! Here's what's happening with your platform.
            </Typography>
          </Box>
        </Box>
      </Box>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Total Users"
            value={stats?.totalAuthors || 0}
            icon={<People sx={{ fontSize: 32, color: "#fff" }} />}
            color="#6366f1"
            gradient="linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)"
            onClick={() => navigate("/admin/authors")}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Active Posts"
            value={stats?.totalPosts || 0}
            icon={<Article sx={{ fontSize: 32, color: "#fff" }} />}
            trend={12}
            color="#10b981"
            gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)"
            onClick={() => navigate("/admin/posts")}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Pending Reports"
            value={stats?.pendingReports || 0}
            icon={<Flag sx={{ fontSize: 32, color: "#fff" }} />}
            trend={-8}
            color="#f59e0b"
            gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
            onClick={() => navigate("/admin/reports")}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Audit Logs"
            value={stats?.auditLogs || 0}
            icon={<History sx={{ fontSize: 32, color: "#fff" }} />}
            color="#3b82f6"
            gradient="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)"
            onClick={() => navigate("/admin/audit-logs")}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card sx={{ borderRadius: 4, height: "100%" }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Recent Reports
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Latest reported content requiring review
                  </Typography>
                </Box>
                <Button
                  variant="text"
                  endIcon={<ArrowForward />}
                  onClick={() => navigate("/admin/reports")}
                  sx={{ fontWeight: 600 }}
                >
                  View All
                </Button>
              </Box>

              <Stack spacing={2}>
                {recentReports.length === 0 ? (
                  <Box sx={{ textAlign: "center", py: 4 }}>
                    <CheckCircle sx={{ fontSize: 48, color: theme.palette.success.main, mb: 1 }} />
                    <Typography color="text.secondary">No pending reports</Typography>
                  </Box>
                ) : (
                  recentReports.map((report) => (
                    <Paper
                      key={report.id}
                      elevation={0}
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        border: `1px solid ${theme.palette.divider}`,
                        transition: "all 0.2s",
                        "&:hover": {
                          borderColor: theme.palette.primary.main,
                          boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.1)}`,
                        },
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Avatar sx={{ bgcolor: alpha(theme.palette.warning.main, 0.1), color: "warning.main" }}>
                          <Warning />
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                              {report.target_type}
                            </Typography>
                            <Chip
                              label={report.status}
                              size="small"
                              color={getReportStatusColor(report.status)}
                              sx={{ height: 20, fontSize: "0.7rem" }}
                            />
                          </Box>
                          <Typography variant="caption" color="text.secondary">
                            {report.violation_type.replace(/_/g, " ")} • {new Date(report.created_at).toLocaleDateString()}
                          </Typography>
                        </Box>
                        <IconButton size="small">
                          <MoreVert />
                        </IconButton>
                      </Box>
                    </Paper>
                  ))
                )}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Card sx={{ borderRadius: 4, height: "100%" }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Quick Actions
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Common moderation tasks
                  </Typography>
                </Box>
              </Box>

              <Stack spacing={2}>
                <Paper
                  elevation={0}
                  onClick={() => navigate("/admin/posts")}
                  sx={{
                    p: 2.5,
                    borderRadius: 2,
                    border: `1px solid ${theme.palette.divider}`,
                    cursor: "pointer",
                    transition: "all 0.2s",
                    "&:hover": {
                      borderColor: theme.palette.primary.main,
                      background: alpha(theme.palette.primary.main, 0.05),
                    },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Avatar sx={{ bgcolor: alpha(theme.palette.error.main, 0.1), color: "error.main" }}>
                      <Article />
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        Moderate Posts
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Review and manage content
                      </Typography>
                    </Box>
                  </Box>
                </Paper>

                <Paper
                  elevation={0}
                  onClick={() => navigate("/admin/users")}
                  sx={{
                    p: 2.5,
                    borderRadius: 2,
                    border: `1px solid ${theme.palette.divider}`,
                    cursor: "pointer",
                    transition: "all 0.2s",
                    "&:hover": {
                      borderColor: theme.palette.primary.main,
                      background: alpha(theme.palette.primary.main, 0.05),
                    },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Avatar sx={{ bgcolor: alpha(theme.palette.warning.main, 0.1), color: "warning.main" }}>
                      <People />
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        Manage Users
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Suspend or delete accounts
                      </Typography>
                    </Box>
                  </Box>
                </Paper>

                <Paper
                  elevation={0}
                  onClick={() => navigate("/admin/reports")}
                  sx={{
                    p: 2.5,
                    borderRadius: 2,
                    border: `1px solid ${theme.palette.divider}`,
                    cursor: "pointer",
                    transition: "all 0.2s",
                    "&:hover": {
                      borderColor: theme.palette.primary.main,
                      background: alpha(theme.palette.primary.main, 0.05),
                    },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Avatar sx={{ bgcolor: alpha(theme.palette.info.main, 0.1), color: "info.main" }}>
                      <Flag />
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        Review Reports
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Handle flagged content
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid size={{ xs: 12 }}>
          <Card sx={{ borderRadius: 4 }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Recent Posts
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Latest published content
                  </Typography>
                </Box>
                <Button
                  variant="text"
                  endIcon={<ArrowForward />}
                  onClick={() => navigate("/admin/posts")}
                  sx={{ fontWeight: 600 }}
                >
                  View All
                </Button>
              </Box>

              <Grid container spacing={2}>
                {recentPosts.slice(0, 4).map((post) => (
                  <Grid size={{ xs: 12, sm: 6, md: 3 }} key={post.id}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        border: `1px solid ${theme.palette.divider}`,
                        height: "100%",
                        transition: "all 0.2s",
                        "&:hover": {
                          borderColor: theme.palette.primary.main,
                          boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.1)}`,
                        },
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                        <Avatar sx={{ width: 32, height: 32, fontSize: "0.875rem" }}>
                          {post.author?.profile?.name?.charAt(0) || "A"}
                        </Avatar>
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography
                            variant="subtitle2"
                            sx={{
                              fontWeight: 600,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {post.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {post.author?.profile?.name || "Unknown"}
                          </Typography>
                        </Box>
                      </Box>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
                        <Chip
                          label={post.status}
                          size="small"
                          color={post.status === "published" ? "success" : "default"}
                          sx={{ height: 20, fontSize: "0.7rem" }}
                        />
                        <Typography variant="caption" color="text.secondary" sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                          <Schedule sx={{ fontSize: 14 }} />
                          {new Date(post.created_at).toLocaleDateString()}
                        </Typography>
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}