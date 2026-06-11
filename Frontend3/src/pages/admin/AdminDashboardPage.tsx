import { Box, Grid, Typography, useTheme } from "@mui/material";

import { People, Article, Flag, History, TrendingUp } from "@mui/icons-material";

import { useEffect, useState, useCallback } from "react";

import StatCard from "../../components/admin/StatCard";
import { adminService } from "../../services/adminService";
import type { DashboardStats } from "../../types/admin.types";

export default function AdminDashboardPage() {
  const theme = useTheme();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  const loadStats = useCallback(async () => {
    try {
      const data = await adminService.getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error("Failed to load dashboard stats:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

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
          Welcome to Admin Panel
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Monitor and manage your content management system
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Total Authors"
            value={stats?.totalAuthors || 0}
            icon={<People sx={{ fontSize: 28 }} />}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Active Posts"
            value={stats?.totalPosts || 0}
            icon={<Article sx={{ fontSize: 28 }} />}
            color={theme.palette.success.main}
            gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Pending Reports"
            value={stats?.pendingReports || 0}
            icon={<Flag sx={{ fontSize: 28 }} />}
            color={theme.palette.warning.main}
            gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Audit Logs"
            value={stats?.auditLogs || 0}
            icon={<History sx={{ fontSize: 28 }} />}
            color={theme.palette.info.main}
            gradient="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Box
            sx={{
              p: 3,
              background: theme.palette.background.paper,
              borderRadius: 3,
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
              <TrendingUp sx={{ color: theme.palette.primary.main }} />
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Quick Actions
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Navigate to the sidebar menu to manage authors, moderate posts, review reports, and
              view audit logs.
            </Typography>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <Box
            sx={{
              p: 3,
              background: theme.palette.background.paper,
              borderRadius: 3,
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              System Status
            </Typography>
            <Typography variant="body2" color="text.secondary">
              All systems operational. The CMS is running smoothly with no reported issues.
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}