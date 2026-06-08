import { useState, useEffect } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Typography,
  Grid,
  Paper,
  Chip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  InputAdornment,
  Tabs,
  Tab,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

import {
  Add as AddIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Visibility as VisibilityIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  MoreVert as MoreIcon,
  Public as PublicIcon,
  Drafts as DraftIcon,
} from "@mui/icons-material";

import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import { format, formatDistanceToNow } from "date-fns";

interface Post {
  id: string;
  title: string;
  status: string;
  author_id: string;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  categories: { id: string; name: string }[];
  tags: { id: string; name: string }[];
}

export default function MyContentPage() {
  const navigate = useNavigate();

  const [posts, setPosts] = useState<Post[]>([]);

  const [loading, setLoading] = useState(true);

  const [tabValue, setTabValue] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");

  const [page, setPage] = useState(0);

  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [deleteDialog, setDeleteDialog] = useState(false);

  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("access_token");

      const response = await fetch(
        "http://localhost:8000/api/v1/posts/my-published",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setPosts(data.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch posts:", error);

      toast.error("Failed to load your content");
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePost = async () => {
    if (!selectedPost) return;

    try {
      const token = localStorage.getItem("access_token");

      const response = await fetch(
        `http://localhost:8000/api/v1/posts/${selectedPost.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        toast.success("Post deleted successfully");

        fetchPosts();
      } else {
        throw new Error("Delete failed");
      }
    } catch (error) {
      toast.error("Failed to delete post");
    } finally {
      setDeleteDialog(false);

      setSelectedPost(null);
    }
  };

  const publishedPosts = posts.filter((p) => p.status === "published");

  const draftPosts = posts.filter((p) => p.status === "draft");

  const filteredPosts =
    tabValue === 0
      ? publishedPosts.filter((p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : draftPosts.filter((p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase())
        );

  const displayPosts = filteredPosts.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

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
              alignItems: "flex-start",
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
                My Content
              </Typography>

              <Typography
                variant="body1"
                color="text.secondary"
              >
                Manage your published posts and drafts
              </Typography>
            </Box>

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => navigate("/app/workspace")}
              sx={{
                background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                px: 3,
              }}
            >
              Create New
            </Button>
          </Box>
        </motion.div>

        <Grid
          container
          spacing={3}
        >
          <Grid size={{ xs: 12, sm: 4 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  border: (theme) => `1px solid ${theme.palette.divider}`,
                  background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                  color: "white",
                }}
              >
                <Stack spacing={1}>
                  <Typography
                    variant="body2"
                    sx={{ opacity: 0.9 }}
                  >
                    Published Posts
                  </Typography>

                  <Typography
                    variant="h3"
                    fontWeight={700}
                  >
                    {publishedPosts.length}
                  </Typography>
                </Stack>
              </Paper>
            </motion.div>
          </Grid>

          <Grid size={{ xs: 12, sm: 4 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  border: (theme) => `1px solid ${theme.palette.divider}`,
                  background: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)",
                  color: "white",
                }}
              >
                <Stack spacing={1}>
                  <Typography
                    variant="body2"
                    sx={{ opacity: 0.9 }}
                  >
                    Draft Posts
                  </Typography>

                  <Typography
                    variant="h3"
                    fontWeight={700}
                  >
                    {draftPosts.length}
                  </Typography>
                </Stack>
              </Paper>
            </motion.div>
          </Grid>

          <Grid size={{ xs: 12, sm: 4 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  border: (theme) => `1px solid ${theme.palette.divider}`,
                  background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                  color: "white",
                }}
              >
                <Stack spacing={1}>
                  <Typography
                    variant="body2"
                    sx={{ opacity: 0.9 }}
                  >
                    Total Engagement
                  </Typography>

                  <Typography
                    variant="h3"
                    fontWeight={700}
                  >
                    2.4K
                  </Typography>
                </Stack>
              </Paper>
            </motion.div>
          </Grid>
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
            <Box
              sx={{
                borderBottom: 1,
                borderColor: "divider",
                px: 2,
                pt: 2,
              }}
            >
              <Tabs
                value={tabValue}
                onChange={(_, v) => setTabValue(v)}
              >
                <Tab
                  label={`Published (${publishedPosts.length})`}
                  icon={<PublicIcon />}
                  iconPosition="start"
                />

                <Tab
                  label={`Drafts (${draftPosts.length})`}
                  icon={<DraftIcon />}
                  iconPosition="start"
                />
              </Tabs>
            </Box>

            <Box sx={{ p: 2 }}>
              <TextField
                size="small"
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: <SearchIcon color="action" />,
                }}
                sx={{ minWidth: 300 }}
              />
            </Box>

            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Title</TableCell>

                    <TableCell>Status</TableCell>

                    <TableCell>Categories</TableCell>

                    <TableCell>Published</TableCell>

                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {displayPosts.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        align="center"
                        sx={{ py: 8 }}
                      >
                        <Typography
                          variant="body1"
                          color="text.secondary"
                        >
                          {searchQuery
                            ? "No posts match your search"
                            : tabValue === 0
                            ? "No published posts yet"
                            : "No drafts yet"}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ) : (
                    displayPosts.map((post) => (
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
                              fontWeight: 600,
                            }}
                          />
                        </TableCell>

                        <TableCell>
                          <Stack
                            direction="row"
                            spacing={0.5}
                          >
                            {post.categories.slice(0, 2).map((cat) => (
                              <Chip
                                key={cat.id}
                                label={cat.name}
                                size="small"
                                variant="outlined"
                              />
                            ))}

                            {post.categories.length > 2 && (
                              <Chip
                                label={`+${post.categories.length - 2}`}
                                size="small"
                              />
                            )}
                          </Stack>
                        </TableCell>

                        <TableCell>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                          >
                            {post.published_at
                              ? formatDistanceToNow(
                                  new Date(post.published_at),
                                  { addSuffix: true }
                                )
                              : "Not published"}
                          </Typography>
                        </TableCell>

                        <TableCell align="right">
                          <IconButton
                            size="small"
                            onClick={() =>
                              navigate(
                                `/app/workspace/editor/${post.id}`
                              )
                            }
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>

                          <IconButton
                            size="small"
                            onClick={() => {
                              setSelectedPost(post);
                              setDeleteDialog(true);
                            }}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>

              <TablePagination
                rowsPerPageOptions={[5, 10, 25]}
                component="div"
                count={filteredPosts.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={(_, newPage) => setPage(newPage)}
                onRowsPerPageChange={(e) => {
                  setRowsPerPage(parseInt(e.target.value, 10));
                  setPage(0);
                }}
              />
            </TableContainer>
          </Paper>
        </motion.div>
      </Stack>

      <Dialog
        open={deleteDialog}
        onClose={() => setDeleteDialog(false)}
      >
        <DialogTitle>Delete Post</DialogTitle>

        <DialogContent>
          <Typography>
            Are you sure you want to delete "{selectedPost?.title}"? This
            action cannot be undone.
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setDeleteDialog(false)}>Cancel</Button>

          <Button
            variant="contained"
            color="error"
            onClick={handleDeletePost}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}