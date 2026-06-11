import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Chip,
  IconButton,
  useTheme,
  TextField,
  InputAdornment,
  Grid,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  alpha,
  Stack,
  Tabs,
  Tab,
} from "@mui/material";

import {
  Person,
  Email,
  Schedule,
  MoreVert,
  Search,
  Block,
  Delete,
  CheckCircle,
  Warning,
} from "@mui/icons-material";

import { useEffect, useState, useCallback } from "react";

import { adminService } from "../../services/adminService";
import type { AdminAuthor } from "../../types/admin.types";
import SuspendUserDialog from "../../components/admin/SuspendUserDialog";
import DeleteUserDialog from "../../components/admin/DeleteUserDialog";

export default function UserManagementPage() {
  const theme = useTheme();
  const [users, setUsers] = useState<AdminAuthor[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<AdminAuthor[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState(0);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedUser, setSelectedUser] = useState<AdminAuthor | null>(null);
  const [suspendDialogOpen, setSuspendDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const loadUsers = useCallback(async () => {
    try {
      const data = await adminService.getAuthors();
      setUsers(data.filter((user) => user.role === "author"));
    } catch (error) {
      console.error("Failed to load users:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  useEffect(() => {
    let filtered = users;

    if (activeTab === 1) {
      filtered = users.filter(u => u.is_active && !u.is_suspended);
    } else if (activeTab === 2) {
      filtered = users.filter(u => u.is_suspended);
    } else if (activeTab === 3) {
      filtered = users.filter(u => !u.is_active && !u.is_suspended);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (user) =>
          user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          user.email.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredUsers(filtered);
  }, [searchQuery, users, activeTab]);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, user: AdminAuthor) => {
    setAnchorEl(event.currentTarget);
    setSelectedUser(user);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedUser(null);
  };

  const handleSuspendClick = () => {
    handleMenuClose();
    setSuspendDialogOpen(true);
  };

  const handleDeleteClick = () => {
    handleMenuClose();
    setDeleteDialogOpen(true);
  };

  const handleActionComplete = () => {
    loadUsers();
  };

  const activeCount = users.filter(u => u.is_active && !u.is_suspended).length;
  const suspendedCount = users.filter(u => u.is_suspended).length;
  const inactiveCount = users.filter(u => !u.is_active && !u.is_suspended).length;

  return (
    <Box sx={{ maxWidth: "1400px", mx: "auto" }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
          User Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage user accounts, suspensions, and deletions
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
              <Tab label={`All (${users.length})`} />
              <Tab label={`Active (${activeCount})`} />
              <Tab label={`Suspended (${suspendedCount})`} />
              <Tab label={`Inactive (${inactiveCount})`} />
            </Tabs>

            <TextField
              placeholder="Search users..."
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
          {filteredUsers.map((user) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={user.id}>
              <Card
                sx={{
                  borderRadius: 3,
                  border: `1px solid ${theme.palette.divider}`,
                  transition: "all 0.3s",
                  height: "100%",
                  opacity: user.is_suspended ? 0.7 : 1,
                  "&:hover": {
                    borderColor: theme.palette.primary.main,
                    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", mb: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Avatar
                        sx={{
                          width: 56,
                          height: 56,
                          bgcolor: alpha(theme.palette.secondary.main, 0.1),
                          color: theme.palette.secondary.main,
                          fontSize: "1.5rem",
                          fontWeight: 700,
                        }}
                      >
                        {user.name?.charAt(0).toUpperCase() || user.email.charAt(0).toUpperCase()}
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                          {user.name || "Unknown"}
                        </Typography>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                          <Email sx={{ fontSize: 14, color: "text.secondary" }} />
                          <Typography variant="caption" color="text.secondary">
                            {user.email}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                    <IconButton size="small" onClick={(e) => handleMenuOpen(e, user)}>
                      <MoreVert />
                    </IconButton>
                  </Box>

                  <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                    <Chip
                      label="Author"
                      size="small"
                      icon={<Person />}
                      sx={{ fontWeight: 600 }}
                    />
                    <Chip
                      label={user.is_suspended ? "Suspended" : user.is_active ? "Active" : "Inactive"}
                      size="small"
                      color={user.is_suspended ? "error" : user.is_active ? "success" : "default"}
                      icon={user.is_suspended ? <Warning /> : <CheckCircle />}
                      sx={{ fontWeight: 600 }}
                    />
                  </Stack>

                  {user.is_suspended && user.suspended_until && (
                    <Box
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        background: alpha(theme.palette.error.main, 0.1),
                        mb: 2,
                      }}
                    >
                      <Typography variant="caption" color="error.main" sx={{ fontWeight: 600 }}>
                        Suspended until {new Date(user.suspended_until).toLocaleDateString()}
                      </Typography>
                    </Box>
                  )}

                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "text.secondary" }}>
                    <Schedule sx={{ fontSize: 16 }} />
                    <Typography variant="caption">
                      Joined {new Date(user.created_at).toLocaleDateString()}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MenuItem onClick={handleSuspendClick}>
          <ListItemIcon>
            <Block color="warning" />
          </ListItemIcon>
          <ListItemText>Suspend User</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleDeleteClick} sx={{ color: "error.main" }}>
          <ListItemIcon>
            <Delete color="error" />
          </ListItemIcon>
          <ListItemText>Delete User</ListItemText>
        </MenuItem>
      </Menu>

      {selectedUser && (
        <>
          <SuspendUserDialog
            open={suspendDialogOpen}
            onClose={() => setSuspendDialogOpen(false)}
            userId={selectedUser.id}
            userName={selectedUser.name || selectedUser.email}
            onComplete={handleActionComplete}
          />
          <DeleteUserDialog
            open={deleteDialogOpen}
            onClose={() => setDeleteDialogOpen(false)}
            userId={selectedUser.id}
            userName={selectedUser.name || selectedUser.email}
            onComplete={handleActionComplete}
          />
        </>
      )}
    </Box>
  );
}