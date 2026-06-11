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
  Article,
  Schedule,
  MoreVert,
  Search,
  Delete,
  Visibility,
  Restore,
  Warning,
} from "@mui/icons-material";

import { useEffect, useState, useCallback } from "react";

import { adminService } from "../../services/adminService";
import type { AdminPost } from "../../types/admin.types";
import DeletePostDialog from "../../components/admin/DeletePostDialog";

export default function PostsPage() {
  const theme = useTheme();
  const [posts, setPosts] = useState<AdminPost[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<AdminPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState(0);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedPost, setSelectedPost] = useState<AdminPost | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteType, setDeleteType] = useState<"soft" | "hard">("soft");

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

  useEffect(() => {
    let filtered = posts;
    
    if (activeTab === 1) {
      filtered = posts.filter(p => p.status === "published");
    } else if (activeTab === 2) {
      filtered = posts.filter(p => p.status === "draft");
    } else if (activeTab === 3) {
      filtered = posts.filter(p => p.is_deleted);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          post.author?.profile?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          post.author?.email.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredPosts(filtered);
  }, [searchQuery, posts, activeTab]);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, post: AdminPost) => {
    setAnchorEl(event.currentTarget);
    setSelectedPost(post);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedPost(null);
  };

  const handleSoftDelete = () => {
    handleMenuClose();
    setDeleteType("soft");
    setDeleteDialogOpen(true);
  };

  const handleHardDelete = () => {
    handleMenuClose();
    setDeleteType("hard");
    setDeleteDialogOpen(true);
  };

  const handleActionComplete = () => {
    loadPosts();
  };

  const publishedCount = posts.filter(p => p.status === "published").length;
  const draftCount = posts.filter(p => p.status === "draft").length;
  const deletedCount = posts.filter(p => p.is_deleted).length;

  return (
    <Box sx={{ maxWidth: "1400px", mx: "auto" }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
          Posts Moderation
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Review, moderate, and manage all posts in the system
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
              <Tab label={`All (${posts.length})`} />
              <Tab label={`Published (${publishedCount})`} />
              <Tab label={`Drafts (${draftCount})`} />
              <Tab label={`Deleted (${deletedCount})`} />
            </Tabs>

            <TextField
              placeholder="Search posts..."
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
          {filteredPosts.map((post) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={post.id}>
              <Card
                sx={{
                  borderRadius: 3,
                  border: `1px solid ${theme.palette.divider}`,
                  transition: "all 0.3s",
                  height: "100%",
                  opacity: post.is_deleted ? 0.6 : 1,
                  "&:hover": {
                    borderColor: theme.palette.primary.main,
                    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.15)}`,
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                    <Avatar
                      sx={{
                        bgcolor: alpha(theme.palette.primary.main, 0.1),
                        color: theme.palette.primary.main,
                      }}
                    >
                      <Article />
                    </Avatar>
                    {!post.is_deleted && (
                      <IconButton size="small" onClick={(e) => handleMenuOpen(e, post)}>
                        <MoreVert />
                      </IconButton>
                    )}
                  </Box>

                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      mb: 1,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                    }}
                  >
                    {post.title}
                  </Typography>

                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                    <Avatar sx={{ width: 24, height: 24, fontSize: "0.75rem" }}>
                      {post.author?.profile?.name?.charAt(0) || "A"}
                    </Avatar>
                    <Typography variant="caption" color="text.secondary">
                      {post.author?.profile?.name || post.author?.email || "Unknown"}
                    </Typography>
                  </Box>

                  <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                    <Chip
                      label={post.status}
                      size="small"
                      color={post.status === "published" ? "success" : "default"}
                      sx={{ fontWeight: 600 }}
                    />
                    {post.is_deleted && (
                      <Chip
                        label="Deleted"
                        size="small"
                        color="error"
                        icon={<Warning />}
                        sx={{ fontWeight: 600 }}
                      />
                    )}
                  </Stack>

                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: "text.secondary" }}>
                    <Schedule sx={{ fontSize: 16 }} />
                    <Typography variant="caption">
                      {new Date(post.created_at).toLocaleDateString()}
                    </Typography>
                  </Box>

                  {post.categories.length > 0 && (
                    <Box sx={{ mt: 2, pt: 2, borderTop: `1px solid ${theme.palette.divider}` }}>
                      <Box sx={{ display: "flex", flexDirection: "row", gap: 0.5, flexWrap: "wrap" }}>
                        {post.categories.slice(0, 3).map((cat) => (
                          <Chip
                            key={cat.id}
                            label={cat.name}
                            size="small"
                            variant="outlined"
                            sx={{ fontSize: "0.7rem", height: 20 }}
                          />
                        ))}
                        {post.categories.length > 3 && (
                          <Typography variant="caption" color="text.secondary">
                            +{post.categories.length - 3} more
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  )}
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
        <MenuItem onClick={handleMenuClose}>
          <ListItemIcon>
            <Visibility />
          </ListItemIcon>
          <ListItemText>View Details</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleSoftDelete}>
          <ListItemIcon>
            <Restore color="warning" />
          </ListItemIcon>
          <ListItemText>Soft Delete</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleHardDelete} sx={{ color: "error.main" }}>
          <ListItemIcon>
            <Delete color="error" />
          </ListItemIcon>
          <ListItemText>Hard Delete</ListItemText>
        </MenuItem>
      </Menu>

      {selectedPost && (
        <DeletePostDialog
          open={deleteDialogOpen}
          onClose={() => setDeleteDialogOpen(false)}
          postId={selectedPost.id}
          postTitle={selectedPost.title}
          deleteType={deleteType}
          onComplete={handleActionComplete}
        />
      )}
    </Box>
  );
}