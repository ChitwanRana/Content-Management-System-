import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Card,
  CardContent,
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
  AdminPanelSettings,
} from "@mui/icons-material";
import { adminService } from "../../services/adminService";
import type { DashboardStats } from "../../types/admin.types";

interface StatCardProps {
  title: string;
  value: number;
  icon: typeof People;
  onClick?: () => void;
}

function StatCard({ title, value, icon: Icon, onClick }: StatCardProps) {
  const theme = useTheme();
  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: onClick ? "pointer" : "default",
        borderRadius: 2,
        border: `1px solid ${theme.palette.divider}`,
        bgcolor: "background.paper",
        transition: "all 0.2s ease",
        "&:hover": onClick
          ? {
              borderColor: theme.palette.primary.main,
              boxShadow: `0 2px 8px ${alpha(theme.palette.primary.main, 0.12)}`,
            }
          : {},
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <Box>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ fontWeight: 500, mb: 0.5 }}
            >
              {title}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              {value}
            </Typography>
          </Box>
          <Box
            sx={{
              p: 1,
              borderRadius: 1.5,
              bgcolor: alpha(theme.palette.primary.main, 0.08),
              color: theme.palette.primary.main,
            }}
          >
            <Icon sx={{ fontSize: 22 }} />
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
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
          Dashboard
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Overview of your content management system
        </Typography>
      </Box>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          {loading ? (
            <Skeleton variant="rounded" height={94} sx={{ borderRadius: 2 }} />
          ) : (
            <StatCard
              title="Total Users"
              value={stats?.totalAuthors || 0}
              icon={People}
              onClick={() => navigate("/admin/users")}
            />
          )}
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          {loading ? (
            <Skeleton variant="rounded" height={94} sx={{ borderRadius: 2 }} />
          ) : (
            <StatCard
              title="Active Posts"
              value={stats?.totalPosts || 0}
              icon={Article}
              onClick={() => navigate("/admin/posts")}
            />
          )}
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          {loading ? (
            <Skeleton variant="rounded" height={94} sx={{ borderRadius: 2 }} />
          ) : (
            <StatCard
              title="Pending Reports"
              value={stats?.pendingReports || 0}
              icon={Flag}
              onClick={() => navigate("/admin/reports")}
            />
          )}
        </Grid>
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          {loading ? (
            <Skeleton variant="rounded" height={94} sx={{ borderRadius: 2 }} />
          ) : (
            <StatCard
              title="Audit Logs"
              value={stats?.totalAuditLogs || 0}
              icon={History}
              onClick={() => navigate("/admin/audit-logs")}
            />
          )}
        </Grid>
      </Grid>

      <Card
        sx={{
          borderRadius: 2,
          border: `1px solid ${theme.palette.divider}`,
          bgcolor: "background.paper",
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              sx={{
                p: 1.5,
                borderRadius: 2,
                bgcolor: alpha(theme.palette.primary.main, 0.08),
                color: theme.palette.primary.main,
              }}
            >
              <AdminPanelSettings sx={{ fontSize: 28 }} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                Welcome to Admin Panel
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Manage content, moderate posts, review reports, and monitor system activity.
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}