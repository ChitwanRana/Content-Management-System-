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
} from "@mui/material";
import {
  Article,
  MoreVert,
  Delete,
  Visibility,
  Restore,
  Warning,
  Schedule,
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
  const [deleteType, setDeleteType] = useState<"soft" | "hard">("soft");
  const [reason, setReason] = useState("");
  const [violationType, setViolationType] = useState<ViolationType>("NONE");
  const [actionLoading, setActionLoading] = useState(false);

  const loadPosts = useCallback(async () => {
    try {
      const data = await adminService.getPosts();
      setPosts(data);
    } catch (error) {
      console.error("Failed to load posts:", error);
    } finally {
      setLoading(false);
    }
  }, []);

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

      {loading ? (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" height={120} sx={{ borderRadius: 3 }} />
          ))}
        </Box>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {posts.map((post) => (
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
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                        <Typography variant="body2" color="text.secondary">
                          by {post.author?.profile?.name || post.author?.email || "Unknown"}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          &bull;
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
                  {!post.is_deleted && (
                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuOpen(e, post)}
                      sx={{ color: "text.secondary" }}
                    >
                      <MoreVert />
                    </IconButton>
                  )}
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MenuItem onClick={handleMenuClose}>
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
