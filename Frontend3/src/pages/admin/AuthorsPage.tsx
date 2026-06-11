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
} from "@mui/material";

import {
  Person,
  Email,
  Schedule,
  MoreVert,
  Search,
  AdminPanelSettings,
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

export default function AuthorsPage() {
  const theme = useTheme();
  const [authors, setAuthors] = useState<AdminAuthor[]>([]);
  const [filteredAuthors, setFilteredAuthors] = useState<AdminAuthor[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedAuthor, setSelectedAuthor] = useState<AdminAuthor | null>(null);
  const [suspendDialogOpen, setSuspendDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const loadAuthors = useCallback(async () => {
    try {
      const data = await adminService.getAuthors();
      setAuthors(data);
      setFilteredAuthors(data);
    } catch (error) {
      console.error("Failed to load authors:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAuthors();
  }, [loadAuthors]);

  useEffect(() => {
    const filtered = authors.filter(
      (author) =>
        author.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        author.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredAuthors(filtered);
  }, [searchQuery, authors]);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, author: AdminAuthor) => {
    setAnchorEl(event.currentTarget);
    setSelectedAuthor(author);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedAuthor(null);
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
    loadAuthors();
  };

  const getStatusColor = (author: AdminAuthor) => {
    if (author.is_suspended) return "error";
    if (author.is_active) return "success";
    return "default";
  };

  const getStatusLabel = (author: AdminAuthor) => {
    if (author.is_suspended) return "Suspended";
    if (author.is_active) return "Active";
    return "Inactive";
  };

  return (
    <Box sx={{ maxWidth: "1400px", mx: "auto" }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
          Authors Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          View and manage all authors in the system
        </Typography>
      </Box>

      <Card sx={{ mb: 3, borderRadius: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <TextField
            placeholder="Search authors by name or email..."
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
            sx={{ maxWidth: 500 }}
          />
        </CardContent>
      </Card>

      {loading ? (
        <Typography>Loading...</Typography>
      ) : (
        <Grid container spacing={3}>
          {filteredAuthors.map((author) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={author.id}>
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
                  <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", mb: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Avatar
                        sx={{
                          width: 56,
                          height: 56,
                          bgcolor: author.role === "admin" 
                            ? alpha(theme.palette.primary.main, 0.1)
                            : alpha(theme.palette.secondary.main, 0.1),
                          color: author.role === "admin" 
                            ? theme.palette.primary.main
                            : theme.palette.secondary.main,
                          fontSize: "1.5rem",
                          fontWeight: 700,
                        }}
                      >
                        {author.name?.charAt(0).toUpperCase() || author.email.charAt(0).toUpperCase()}
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                          {author.name || "Unknown"}
                        </Typography>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                          <Email sx={{ fontSize: 14, color: "text.secondary" }} />
                          <Typography variant="caption" color="text.secondary">
                            {author.email}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                    {author.role === "author" && (
                      <IconButton
                        size="small"
                        onClick={(e) => handleMenuOpen(e, author)}
                      >
                        <MoreVert />
                      </IconButton>
                    )}
                  </Box>

                  <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                    <Chip
                      label={author.role}
                      size="small"
                      color={author.role === "admin" ? "primary" : "default"}
                      icon={author.role === "admin" ? <AdminPanelSettings /> : <Person />}
                      sx={{ fontWeight: 600 }}
                    />
                    <Chip
                      label={getStatusLabel(author)}
                      size="small"
                      color={getStatusColor(author)}
                      icon={author.is_suspended ? <Warning /> : <CheckCircle />}
                      sx={{ fontWeight: 600 }}
                    />
                  </Stack>

                  {author.is_suspended && author.suspended_until && (
                    <Box
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        background: alpha(theme.palette.error.main, 0.1),
                        mb: 2,
                      }}
                    >
                      <Typography variant="caption" color="error.main" sx={{ fontWeight: 600 }}>
                        Suspended until {new Date(author.suspended_until).toLocaleDateString()}
                      </Typography>
                    </Box>
                  )}

                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: "text.secondary" }}>
                    <Schedule sx={{ fontSize: 16 }} />
                    <Typography variant="caption">
                      Joined {new Date(author.created_at).toLocaleDateString()}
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

      {selectedAuthor && (
        <>
          <SuspendUserDialog
            open={suspendDialogOpen}
            onClose={() => setSuspendDialogOpen(false)}
            userId={selectedAuthor.id}
            userName={selectedAuthor.name || selectedAuthor.email}
            onComplete={handleActionComplete}
          />
          <DeleteUserDialog
            open={deleteDialogOpen}
            onClose={() => setDeleteDialogOpen(false)}
            userId={selectedAuthor.id}
            userName={selectedAuthor.name || selectedAuthor.email}
            onComplete={handleActionComplete}
          />
        </>
      )}
    </Box>
  );
}