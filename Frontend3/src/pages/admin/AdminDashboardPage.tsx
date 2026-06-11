import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  alpha,
  useTheme,
  Skeleton,
  Grid,
} from "@mui/material";
import {
  People,
  Article,
  Flag,
  History,
  TrendingUp,
  TrendingDown,
  AdminPanelSettings,
} from "@mui/icons-material";
import { adminService } from "../../services/adminService";
import type { DashboardStats } from "../../types/admin.types";

interface StatCardProps {
  title: string;
  value: number;
  icon: typeof People;
  color: string;
  gradient: string;
  trend?: number;
  onClick?: () => void;
}

function StatCard({ title, value, icon: Icon, color, gradient, trend, onClick }: StatCardProps) {
  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: onClick ? "pointer" : "default",
        background: gradient,
        color: "#fff",
        borderRadius: 3,
        position: "relative",
        overflow: "hidden",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        "&:hover": onClick
          ? {
              transform: "translateY(-4px)",
              boxShadow: `0 12px 24px ${alpha(color, 0.4)}`,
            }
          : {},
        "&::before": {
          content: '""',
          position: "absolute",
          top: -40,
          right: -40,
          width: 140,
          height: 140,
          borderRadius: "50%",
          background: alpha("#fff", 0.1),
        },
      }}
    >
      <CardContent sx={{ p: 3, position: "relative", zIndex: 1 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <Box>
            <Typography variant="body2" sx={{ opacity: 0.9, mb: 1, fontWeight: 500 }}>
              {title}
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>
              {value}
            </Typography>
            {trend !== undefined && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                {trend >= 0 ? <TrendingUp fontSize="small" /> : <TrendingDown fontSize="small" />}
                <Typography variant="caption" sx={{ opacity: 0.9 }}>
                  {Math.abs(trend)}% from last month
                </Typography>
              </Box>
            )}
          </Box>
          <Box
            sx={{
              p: 1.5,
              borderRadius: 2,
              background: alpha("#fff", 0.2),
              backdropFilter: "blur(10px)",
            }}
          >
            <Icon sx={{ fontSize: 28 }} />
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
  const [loading, setLoading] = useState(true);

  const loadStats = useCallback(async () => {
    try {
      const data = await adminService.getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error("Failed to load stats:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  return (
    <Box sx={{ maxWidth: 1400, mx: "auto" }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
          Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Overview of your content management system
        </Typography>
      </Box>

      {/* Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          {loading ? (
            <Skeleton variant="rounded" height={140} sx={{ borderRadius: 3 }} />
          ) : (
            <StatCard
              title="Total Authors"
              value={stats?.totalAuthors || 0}
              icon={People}
              color="#6366f1"
              gradient="linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)"
              trend={12}
              onClick={() => navigate("/admin/authors")}
            />
          )}
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          {loading ? (
            <Skeleton variant="rounded" height={140} sx={{ borderRadius: 3 }} />
          ) : (
            <StatCard
              title="Active Posts"
              value={stats?.totalPosts || 0}
              icon={Article}
              color="#10b981"
              gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)"
              trend={8}
              onClick={() => navigate("/admin/posts")}
            />
          )}
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          {loading ? (
            <Skeleton variant="rounded" height={140} sx={{ borderRadius: 3 }} />
          ) : (
            <StatCard
              title="Pending Reports"
              value={stats?.pendingReports || 0}
              icon={Flag}
              color="#f59e0b"
              gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
              trend={-5}
              onClick={() => navigate("/admin/reports")}
            />
          )}
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          {loading ? (
            <Skeleton variant="rounded" height={140} sx={{ borderRadius: 3 }} />
          ) : (
            <StatCard
              title="Audit Logs"
              value={stats?.totalAuditLogs || 0}
              icon={History}
              color="#3b82f6"
              gradient="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)"
              onClick={() => navigate("/admin/audit-logs")}
            />
          )}
        </Grid>
      </Grid>

      {/* Welcome Card */}
      <Card
        sx={{
          borderRadius: 3,
          background: theme.customGradients.card,
          border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 3, flexWrap: "wrap" }}>
            <Avatar
              sx={{
                width: 64,
                height: 64,
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                color: theme.palette.primary.main,
              }}
            >
              <AdminPanelSettings sx={{ fontSize: 32 }} />
            </Avatar>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                Welcome to Admin Panel
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600 }}>
                Manage your content, moderate posts, review reports, and monitor system activity from this central dashboard.
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
