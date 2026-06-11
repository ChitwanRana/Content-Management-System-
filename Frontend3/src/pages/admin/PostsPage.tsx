import { useEffect, useState, useCallback } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Chip,
  IconButton,
  useTheme,
  alpha,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  Skeleton,
  Divider,
  Grid,
  Paper,
} from "@mui/material";
import {
  Article,
  MoreVert,
  Delete,
  Visibility,
  Restore,
  Warning,
  Schedule,
  Person,
  CalendarToday,
  Category,
  FilterList,
} from "@mui/icons-material";
import { adminService } from "../../services/adminService";
import type { AdminPost, ViolationType } from "../../types/admin.types";
import { VIOLATION_TYPE_OPTIONS } from "../../types/admin.types";

export default function PostsPage() {
  const theme = useTheme();
  const [posts, setPosts] = useState<AdminPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedPost, setSelectedPost] = useState<AdminPost | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [deleteType, setDeleteType] = useState<"soft" | "hard">("soft");
  const [reason, setReason] = useState("");
  const [violationType, setViolationType] = useState<ViolationType>("NONE");
  const [actionLoading, setActionLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [deletedFilter, setDeletedFilter] = useState<string>("");

  const loadPosts = useCallback(async () => {
    try {
      const params: { status?: string; is_deleted?: boolean } = {};
      if (statusFilter) params.status = statusFilter;
      if (deletedFilter === "true") params.is_deleted = true;
      else if (deletedFilter === "false") params.is_deleted = false;
      
      const data = await adminService.getPosts(Object.keys(params).length > 0 ? params : undefined);
      setPosts(data);
    } catch (error) {
      console.error("Failed to load posts:", error);
    } finally {
      setLoading(false);
    }
  }, [statusFilter, deletedFilter]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, post: AdminPost) => {
    setAnchorEl(event.currentTarget);
    setSelectedPost(post);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleDelete = async () => {
    if (!selectedPost) return;
    setActionLoading(true);
    try {
      if (deleteType === "soft") {
        await adminService.softDeletePost(selectedPost.id, {
          reason,
          violation_type: violationType,
        });
      } else {
        await adminService.hardDeletePost(selectedPost.id, {
          reason,
          violation_type: violationType,
        });
      }
      setDeleteDialogOpen(false);
      resetDialog();
      loadPosts();
    } catch (error) {
      console.error("Failed to delete post:", error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleRestore = async (post: AdminPost) => {
    setActionLoading(true);
    try {
      await adminService.restorePost(post.id);
      loadPosts();
    } catch (error) {
      console.error("Failed to restore post:", error);
    } finally {
      setActionLoading(false);
    }
  };

  const resetDialog = () => {
    setReason("");
    setViolationType("NONE");
    setSelectedPost(null);
  };

  const openDeleteDialog = (type: "soft" | "hard") => {
    setDeleteType(type);
    setDeleteDialogOpen(true);
    handleMenuClose();
  };

  const openDetailDialog = () => {
    setDetailDialogOpen(true);
    handleMenuClose();
  };

  const getAuthorName = (post: AdminPost) => {
    if (!post.author) return "Unknown";
    if (post.author.profile?.name) return post.author.profile.name;
    return post.author.email || "Unknown";
  };

  return (
    <Box sx={{ maxWidth: 1400, mx: "auto" }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
          Posts Moderation
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Review and moderate all posts in the system
        </Typography>
      </Box>

      <Paper sx={{ p: 2, mb: 3, borderRadius: 3, border: `1px solid ${alpha(theme.palette.divider, 0.5)}` }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
          <FilterList color="primary" />
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            Filters
          </Typography>
        </Box>
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={statusFilter}
              label="Status"
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="published">Published</MenuItem>
              <MenuItem value="draft">Draft</MenuItem>
            </Select>
          </FormControl>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Deleted Status</InputLabel>
            <Select
              value={deletedFilter}
              label="Deleted Status"
              onChange={(e) => setDeletedFilter(e.target.value)}
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="false">Active</MenuItem>
              <MenuItem value="true">Deleted</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Paper>

      {loading ? (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" height={120} sx={{ borderRadius: 3 }} />
          ))}
        </Box>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {posts.length === 0 ? (
            <Paper sx={{ p: 4, textAlign: "center", borderRadius: 3 }}>
              <Article sx={{ fontSize: 48, color: "text.secondary", mb: 2 }} />
              <Typography variant="h6" color="text.secondary">
                No posts found
              </Typography>
            </Paper>
          ) : (
            posts.map((post) => (
              <Card
                key={post.id}
                sx={{
                  borderRadius: 3,
                  border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
                  transition: "all 0.3s ease",
                  opacity: post.is_deleted ? 0.7 : 1,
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
                          bgcolor: alpha(theme.palette.primary.main, 0.1),
                          color: theme.palette.primary.main,
                        }}
                      >
                        <Article />
                      </Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                          {post.title}
                        </Typography>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, flexWrap: "wrap" }}>
                          <Typography variant="body2" color="text.secondary">
                            by {getAuthorName(post)}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            •
                          </Typography>
                          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                            <Schedule sx={{ fontSize: 16, color: "text.secondary" }} />
                            <Typography variant="body2" color="text.secondary">
                              {new Date(post.created_at).toLocaleDateString()}
                            </Typography>
                          </Box>
                        </Box>
                        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                          <Chip
                            size="small"
                            label={post.status}
                            color={post.status === "published" ? "success" : "default"}
                            sx={{ fontWeight: 600 }}
                          />
                          {post.is_deleted && (
                            <Chip
                              size="small"
                              icon={<Warning />}
                              label="Deleted"
                              color="error"
                              sx={{ fontWeight: 600 }}
                            />
                          )}
                          {post.categories?.map((cat) => (
                            <Chip
                              key={cat.id}
                              size="small"
                              variant="outlined"
                              label={cat.name}
                              sx={{ fontSize: "0.75rem" }}
                            />
                          ))}
                        </Box>
                      </Box>
                    </Box>
                    <Box sx={{ display: "flex", gap: 1 }}>
                      {post.is_deleted ? (
                        <Button
                          size="small"
                          variant="outlined"
                          color="success"
                          startIcon={<Restore />}
                          onClick={() => handleRestore(post)}
                          disabled={actionLoading}
                        >
                          Restore
                        </Button>
                      ) : (
                        <IconButton
                          size="small"
                          onClick={(e) => handleMenuOpen(e, post)}
                          sx={{ color: "text.secondary" }}
                        >
                          <MoreVert />
                        </IconButton>
                      )}
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            ))
          )}
        </Box>
      )}

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MenuItem onClick={openDetailDialog}>
          <ListItemIcon>
            <Visibility />
          </ListItemIcon>
          <ListItemText>View Details</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => openDeleteDialog("soft")}>
          <ListItemIcon>
            <Restore color="warning" />
          </ListItemIcon>
          <ListItemText>Soft Delete</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => openDeleteDialog("hard")} sx={{ color: "error.main" }}>
          <ListItemIcon>
            <Delete color="error" />
          </ListItemIcon>
          <ListItemText>Hard Delete</ListItemText>
        </MenuItem>
      </Menu>

      {/* Detail Dialog */}
      <Dialog open={detailDialogOpen} onClose={() => setDetailDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Post Details</DialogTitle>
        <DialogContent>
          {selectedPost && (
            <Box sx={{ pt: 2 }}>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12 }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                    {selectedPost.title}
                  </Typography>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Person sx={{ color: "primary.main" }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Author
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {getAuthorName(selectedPost)}
                      </Typography>
                      {selectedPost.author?.email && (
                        <Typography variant="body2" color="text.secondary">
                          {selectedPost.author.email}
                        </Typography>
                      )}
                    </Box>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <CalendarToday sx={{ color: "primary.main" }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Created
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {new Date(selectedPost.created_at).toLocaleDateString()}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {new Date(selectedPost.created_at).toLocaleTimeString()}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Divider sx={{ my: 1 }} />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="caption" color="text.secondary">
                    Status
                  </Typography>
                  <Box sx={{ mt: 0.5, display: "flex", gap: 1 }}>
                    <Chip
                      size="small"
                      label={selectedPost.status}
                      color={selectedPost.status === "published" ? "success" : "default"}
                      sx={{ fontWeight: 600 }}
                    />
                    {selectedPost.is_deleted && (
                      <Chip
                        size="small"
                        icon={<Warning />}
                        label="Deleted"
                        color="error"
                        sx={{ fontWeight: 600 }}
                      />
                    )}
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                    <Category sx={{ color: "primary.main", mt: 0.5 }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Categories
                      </Typography>
                      <Box sx={{ display: "flex", gap: 0.5, flexWrap: "wrap", mt: 0.5 }}>
                        {selectedPost.categories?.length > 0 ? (
                          selectedPost.categories.map((cat) => (
                            <Chip key={cat.id} size="small" label={cat.name} variant="outlined" />
                          ))
                        ) : (
                          <Typography variant="body2" color="text.secondary">
                            No categories
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Divider sx={{ my: 1 }} />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="caption" color="text.secondary">
                    Post ID
                  </Typography>
                  <Typography variant="body2" sx={{ fontFamily: "monospace", mt: 0.5 }}>
                    {selectedPost.id}
                  </Typography>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="caption" color="text.secondary">
                    Author ID
                  </Typography>
                  <Typography variant="body2" sx={{ fontFamily: "monospace", mt: 0.5 }}>
                    {selectedPost.author_id}
                  </Typography>
                </Grid>

                {selectedPost.is_deleted && (
                  <>
                    <Grid size={{ xs: 12 }}>
                      <Divider sx={{ my: 1 }} />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <Typography variant="caption" color="error.main">
                        This post has been soft deleted
                      </Typography>
                    </Grid>
                  </>
                )}
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => { setDeleteDialogOpen(false); resetDialog(); }} maxWidth="sm" fullWidth>
        <DialogTitle>
          {deleteType === "soft" ? "Soft Delete Post" : "Permanently Delete Post"}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2, display: "flex", flexDirection: "column", gap: 2 }}>
            <Typography color={deleteType === "hard" ? "error" : "warning.main"} sx={{ mb: 1 }}>
              {deleteType === "soft"
                ? "This post will be marked as deleted but can be restored later."
                : "Warning: This action cannot be undone. The post will be permanently removed."}
            </Typography>
            <TextField
              label="Reason"
              multiline
              rows={3}
              fullWidth
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Enter reason for deletion..."
            />
            <FormControl fullWidth>
              <InputLabel>Violation Type</InputLabel>
              <Select
                value={violationType}
                label="Violation Type"
                onChange={(e) => setViolationType(e.target.value as ViolationType)}
              >
                {VIOLATION_TYPE_OPTIONS.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setDeleteDialogOpen(false); resetDialog(); }}>Cancel</Button>
          <Button
            variant="contained"
            color={deleteType === "soft" ? "warning" : "error"}
            onClick={handleDelete}
            disabled={!reason || actionLoading}
          >
            {deleteType === "soft" ? "Soft Delete" : "Delete Permanently"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}