import { useState, useEffect } from "react";

import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  IconButton,
  Tabs,
  Tab,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Stack,
  Avatar,
  LinearProgress,
} from "@mui/material";

import {
  People as PeopleIcon,
  Article as ArticleIcon,
  Flag as FlagIcon,
  TrendingUp as TrendingUpIcon,
  Block as BlockIcon,
  Delete as DeleteIcon,
  Visibility as VisibilityIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Refresh as RefreshIcon,
} from "@mui/icons-material";

import { motion } from "framer-motion";

import toast from "react-hot-toast";

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  is_suspended: boolean;
  created_at: string;
}

interface Post {
  id: string;
  title: string;
  author_name: string;
  status: string;
  created_at: string;
}

interface Report {
  id: string;
  reporter_email: string;
  reported_user_email: string;
  reason: string;
  status: string;
  created_at: string;
}

interface Stats {
  total_users: number;
  total_posts: number;
  total_reports: number;
  engagement_rate: number;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div hidden={value !== index} {...other}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
}

export default function AdminDashboardPage() {
  const [tabValue, setTabValue] = useState(0);

  const [users, setUsers] = useState<User[]>([]);

  const [posts, setPosts] = useState<Post[]>([]);

  const [reports, setReports] = useState<Report[]>([]);

  const [stats, setStats] = useState<Stats>({
    total_users: 0,
    total_posts: 0,
    total_reports: 0,
    engagement_rate: 0,
  });

  const [page, setPage] = useState(0);

  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [searchQuery, setSearchQuery] = useState("");

  const [suspendDialog, setSuspendDialog] = useState(false);

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("access_token");

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [usersRes, postsRes, reportsRes] = await Promise.all([
        fetch("http://localhost:8000/api/v1/admin/authors", { headers }).then(
          (r) => r.json()
        ),
        fetch("http://localhost:8000/api/v1/admin/posts", { headers }).then(
          (r) => r.json()
        ),
        fetch("http://localhost:8000/api/v1/admin/reports", { headers }).then(
          (r) => r.json()
        ),
      ]);

      if (usersRes.success) setUsers(usersRes.data || []);

      if (postsRes.success) setPosts(postsRes.data || []);

      if (reportsRes.success) setReports(reportsRes.data || []);

      setStats({
        total_users: usersRes.data?.length || 0,
        total_posts: postsRes.data?.length || 0,
        total_reports: reportsRes.data?.length || 0,
        engagement_rate: 89,
      });
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);

      toast.error("Failed to load dashboard data");
    }
  };

  const handleSuspendUser = async () => {
    if (!selectedUser) return;

    try {
      const token = localStorage.getItem("access_token");

      const response = await fetch(
        `http://localhost:8000/api/v1/admin/users/${selectedUser.id}/suspend`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.ok) {
        toast.success(
          `User ${selectedUser.name} has been ${
            selectedUser.is_suspended ? "unsuspended" : "suspended"
          }`
        );

        fetchDashboardData();
      } else {
        toast.error("Failed to update user status");
      }
    } catch (error) {
      toast.error("Failed to update user status");
    }

    setSuspendDialog(false);

    setSelectedUser(null);
  };

  const handleDismissReport = async (reportId: string) => {
    try {
      const token = localStorage.getItem("access_token");

      const response = await fetch(
        `http://localhost:8000/api/v1/admin/reports/${reportId}/dismiss`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        toast.success("Report dismissed");

        fetchDashboardData();
      } else {
        toast.error("Failed to dismiss report");
      }
    } catch (error) {
      toast.error("Failed to dismiss report");
    }
  };

  const statsCards = [
    {
      label: "Total Users",
      value: stats.total_users,
      icon: <PeopleIcon />,
      color: "#3b82f6",
      trend: "+12%",
    },
    {
      label: "Total Posts",
      value: stats.total_posts,
      icon: <ArticleIcon />,
      color: "#10b981",
      trend: "+8%",
    },
    {
      label: "Active Reports",
      value: stats.total_reports,
      icon: <FlagIcon />,
      color: "#f59e0b",
      trend: "-3%",
    },
    {
      label: "Engagement Rate",
      value: `${stats.engagement_rate}%`,
      icon: <TrendingUpIcon />,
      color: "#8b5cf6",
      trend: "+5%",
    },
  ];

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Stack spacing={4}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Box>
              <Typography
                variant="h4"
                fontWeight={700}
                gutterBottom
              >
                Admin Dashboard
              </Typography>

              <Typography
                variant="body1"
                color="text.secondary"
              >
                Manage users, content, and reports from one place.
              </Typography>
            </Box>

            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              onClick={fetchDashboardData}
            >
              Refresh
            </Button>
          </Box>
        </motion.div>

        <Grid
          container
          spacing={3}
        >
          {statsCards.map((card, index) => (
            <Grid
              key={card.label}
              size={{ xs: 12, sm: 6, md: 3 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    border: (theme) =>
                      `1px solid ${theme.palette.divider}`,
                    transition: "all 0.3s",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
                    },
                  }}
                >
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="flex-start"
                  >
                    <Box>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        fontWeight={500}
                        gutterBottom
                      >
                        {card.label}
                      </Typography>

                      <Typography
                        variant="h4"
                        fontWeight={700}
                      >
                        {card.value}
                      </Typography>

                      <Chip
                        label={card.trend}
                        size="small"
                        sx={{
                          mt: 1,
                          background: card.trend.startsWith("+")
                            ? "rgba(16, 185, 129, 0.1)"
                            : "rgba(239, 68, 68, 0.1)",
                          color: card.trend.startsWith("+")
                            ? "#10b981"
                            : "#ef4444",
                          fontWeight: 600,
                        }}
                      />
                    </Box>

                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 3,
                        background: `${card.color}15`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: card.color,
                      }}
                    >
                      {card.icon}
                    </Box>
                  </Stack>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Paper
            elevation={0}
            sx={{
              borderRadius: 3,
              border: (theme) => `1px solid ${theme.palette.divider}`,
              overflow: "hidden",
            }}
          >
            <Box sx={{ borderBottom: 1, borderColor: "divider", px: 2, pt: 2 }}>
              <Tabs
                value={tabValue}
                onChange={(_, v) => setTabValue(v)}
              >
                <Tab
                  label="Users"
                  icon={<PeopleIcon />}
                  iconPosition="start"
                />

                <Tab
                  label="Posts"
                  icon={<ArticleIcon />}
                  iconPosition="start"
                />

                <Tab
                  label="Reports"
                  icon={<FlagIcon />}
                  iconPosition="start"
                />
              </Tabs>
            </Box>

            <TabPanel value={tabValue} index={0}>
              <Box sx={{ px: 3, pb: 2 }}>
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                >
                  <TextField
                    size="small"
                    placeholder="Search users..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    InputProps={{
                      startAdornment: <SearchIcon color="action" />,
                    }}
                    sx={{ minWidth: 300 }}
                  />

                  <Button startIcon={<FilterIcon />}>Filter</Button>
                </Stack>
              </Box>

              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>User</TableCell>

                      <TableCell>Email</TableCell>

                      <TableCell>Role</TableCell>

                      <TableCell>Status</TableCell>

                      <TableCell>Joined</TableCell>

                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {users
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((user) => (
                        <TableRow
                          key={user.id}
                          hover
                        >
                          <TableCell>
                            <Stack
                              direction="row"
                              spacing={2}
                              alignItems="center"
                            >
                              <Avatar sx={{ bgcolor: "primary.main" }}>
                                {user.name?.charAt(0).toUpperCase()}
                              </Avatar>

                              <Typography
                                variant="body2"
                                fontWeight={500}
                              >
                                {user.name}
                              </Typography>
                            </Stack>
                          </TableCell>

                          <TableCell>{user.email}</TableCell>

                          <TableCell>
                            <Chip
                              label={user.role}
                              size="small"
                              sx={{
                                background:
                                  user.role === "admin"
                                    ? "rgba(139, 92, 246, 0.1)"
                                    : "rgba(59, 130, 246, 0.1)",
                                color:
                                  user.role === "admin"
                                    ? "#8b5cf6"
                                    : "#3b82f6",
                              }}
                            />
                          </TableCell>

                          <TableCell>
                            <Chip
                              label={
                                user.is_suspended ? "Suspended" : "Active"
                              }
                              size="small"
                              sx={{
                                background: user.is_suspended
                                  ? "rgba(239, 68, 68, 0.1)"
                                  : "rgba(16, 185, 129, 0.1)",
                                color: user.is_suspended
                                  ? "#ef4444"
                                  : "#10b981",
                              }}
                            />
                          </TableCell>

                          <TableCell>
                            {new Date(user.created_at).toLocaleDateString()}
                          </TableCell>

                          <TableCell align="right">
                            <IconButton
                              size="small"
                              onClick={() => {
                                setSelectedUser(user);

                                setSuspendDialog(true);
                              }}
                            >
                              <BlockIcon fontSize="small" />
                            </IconButton>

                            <IconButton size="small">
                              <VisibilityIcon fontSize="small" />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>

                <TablePagination
                  rowsPerPageOptions={[5, 10, 25]}
                  component="div"
                  count={users.length}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={(_, newPage) => setPage(newPage)}
                  onRowsPerPageChange={(e) => {
                    setRowsPerPage(parseInt(e.target.value, 10));

                    setPage(0);
                  }}
                />
              </TableContainer>
            </TabPanel>

            <TabPanel value={tabValue} index={1}>
              <Box sx={{ px: 3, pb: 2 }}>
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                >
                  <TextField
                    size="small"
                    placeholder="Search posts..."
                    InputProps={{
                      startAdornment: <SearchIcon color="action" />,
                    }}
                    sx={{ minWidth: 300 }}
                  />

                  <Button startIcon={<FilterIcon />}>Filter</Button>
                </Stack>
              </Box>

              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Title</TableCell>

                      <TableCell>Author</TableCell>

                      <TableCell>Status</TableCell>

                      <TableCell>Created</TableCell>

                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {posts
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((post) => (
                        <TableRow
                          key={post.id}
                          hover
                        >
                          <TableCell>
                            <Typography
                              variant="body2"
                              fontWeight={500}
                            >
                              {post.title}
                            </Typography>
                          </TableCell>

                          <TableCell>{post.author_name}</TableCell>

                          <TableCell>
                            <Chip
                              label={post.status}
                              size="small"
                              sx={{
                                background:
                                  post.status === "published"
                                    ? "rgba(16, 185, 129, 0.1)"
                                    : "rgba(245, 158, 11, 0.1)",
                                color:
                                  post.status === "published"
                                    ? "#10b981"
                                    : "#f59e0b",
                              }}
                            />
                          </TableCell>

                          <TableCell>
                            {new Date(post.created_at).toLocaleDateString()}
                          </TableCell>

                          <TableCell align="right">
                            <IconButton size="small">
                              <VisibilityIcon fontSize="small" />
                            </IconButton>

                            <IconButton size="small">
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>

                <TablePagination
                  rowsPerPageOptions={[5, 10, 25]}
                  component="div"
                  count={posts.length}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={(_, newPage) => setPage(newPage)}
                  onRowsPerPageChange={(e) => {
                    setRowsPerPage(parseInt(e.target.value, 10));

                    setPage(0);
                  }}
                />
              </TableContainer>
            </TabPanel>

            <TabPanel value={tabValue} index={2}>
              <Box sx={{ px: 3, pb: 2 }}>
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                >
                  <TextField
                    size="small"
                    placeholder="Search reports..."
                    InputProps={{
                      startAdornment: <SearchIcon color="action" />,
                    }}
                    sx={{ minWidth: 300 }}
                  />

                  <Button startIcon={<FilterIcon />}>Filter</Button>
                </Stack>
              </Box>

              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Reporter</TableCell>

                      <TableCell>Reported User</TableCell>

                      <TableCell>Reason</TableCell>

                      <TableCell>Status</TableCell>

                      <TableCell>Date</TableCell>

                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {reports
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((report) => (
                        <TableRow
                          key={report.id}
                          hover
                        >
                          <TableCell>{report.reporter_email}</TableCell>

                          <TableCell>{report.reported_user_email}</TableCell>

                          <TableCell>
                            <Typography
                              variant="body2"
                              sx={{
                                maxWidth: 200,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {report.reason}
                            </Typography>
                          </TableCell>

                          <TableCell>
                            <Chip
                              label={report.status}
                              size="small"
                              sx={{
                                background:
                                  report.status === "pending"
                                    ? "rgba(245, 158, 11, 0.1)"
                                    : report.status === "resolved"
                                    ? "rgba(16, 185, 129, 0.1)"
                                    : "rgba(107, 114, 128, 0.1)",
                                color:
                                  report.status === "pending"
                                    ? "#f59e0b"
                                    : report.status === "resolved"
                                    ? "#10b981"
                                    : "#6b7280",
                              }}
                            />
                          </TableCell>

                          <TableCell>
                            {new Date(report.created_at).toLocaleDateString()}
                          </TableCell>

                          <TableCell align="right">
                            <IconButton
                              size="small"
                              onClick={() => handleDismissReport(report.id)}
                            >
                              <CancelIcon fontSize="small" />
                            </IconButton>

                            <IconButton size="small">
                              <CheckCircleIcon fontSize="small" />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>

                <TablePagination
                  rowsPerPageOptions={[5, 10, 25]}
                  component="div"
                  count={reports.length}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={(_, newPage) => setPage(newPage)}
                  onRowsPerPageChange={(e) => {
                    setRowsPerPage(parseInt(e.target.value, 10));

                    setPage(0);
                  }}
                />
              </TableContainer>
            </TabPanel>
          </Paper>
        </motion.div>
      </Stack>

      <Dialog
        open={suspendDialog}
        onClose={() => setSuspendDialog(false)}
      >
        <DialogTitle>
          {selectedUser?.is_suspended ? "Unsuspend" : "Suspend"} User
        </DialogTitle>

        <DialogContent>
          <Typography>
            Are you sure you want to{" "}
            {selectedUser?.is_suspended ? "unsuspend" : "suspend"}{" "}
            <strong>{selectedUser?.name}</strong>?
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setSuspendDialog(false)}>Cancel</Button>

          <Button
            variant="contained"
            color={selectedUser?.is_suspended ? "primary" : "error"}
            onClick={handleSuspendUser}
          >
            {selectedUser?.is_suspended ? "Unsuspend" : "Suspend"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}