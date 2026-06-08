import { useState, useEffect } from "react";

import {
  Box,
  Grid,
  Paper,
  Typography,
  Stack,
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Button,
  IconButton,
  Chip,
  Avatar,
  TextField,
  InputAdornment,
  Menu,
  MenuItem,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

import {
  Search as SearchIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon,
  ChatBubbleOutline as ChatIcon,
  BookmarkBorder as BookmarkIcon,
  Share as ShareIcon,
  MoreVert as MoreIcon,
  FilterList as FilterIcon,
  Sort as SortIcon,
  Visibility as VisibilityIcon,
} from "@mui/icons-material";

import { motion } from "framer-motion";

import toast from "react-hot-toast";

import { format, formatDistanceToNow } from "date-fns";

interface Post {
  id: string;
  title: string;
  content: string;
  author_name: string;
  author_id: string;
  published_at: string;
  categories: { id: string; name: string }[];
  tags: { id: string; name: string }[];
  likes_count: number;
  comments_count: number;
  views_count: number;
  liked_by_user: boolean;
}

export default function FeedPage() {
  const [posts, setPosts] = useState<Post[]>([]);

  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const [categories, setCategories] = useState<{ id: string; name: string }[]>(
    []
  );

  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const [commentDialog, setCommentDialog] = useState(false);

  const [commentText, setCommentText] = useState("");

  const [comments, setComments] = useState<any[]>([]);

  useEffect(() => {
    fetchPosts();

    fetchCategories();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("access_token");

      const response = await fetch(
        "http://localhost:8000/api/v1/posts/published",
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

      toast.error("Failed to load posts");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const token = localStorage.getItem("access_token");

      const response = await fetch(
        "http://localhost:8000/api/v1/taxonomy/categories",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setCategories(data.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  };

  const handleLike = async (postId: string) => {
    try {
      const token = localStorage.getItem("access_token");

      const response = await fetch(
        `http://localhost:8000/api/v1/interactions/likes/toggle`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ post_id: postId }),
        }
      );

      if (response.ok) {
        setPosts((prevPosts) =>
          prevPosts.map((post) =>
            post.id === postId
              ? {
                  ...post,
                  liked_by_user: !post.liked_by_user,
                  likes_count: post.liked_by_user
                    ? post.likes_count - 1
                    : post.likes_count + 1,
                }
              : post
          )
        );

        toast.success(
          posts.find((p) => p.id === postId)?.liked_by_user
            ? "Post unliked"
            : "Post liked"
        );
      }
    } catch (error) {
      toast.error("Failed to update like");
    }
  };

  const handleViewPost = async (postId: string) => {
    try {
      const post = posts.find((p) => p.id === postId);

      if (post) {
        setSelectedPost(post);

        fetchComments(postId);
      }
    } catch (error) {
      console.error("Failed to view post:", error);
    }
  };

  const fetchComments = async (postId: string) => {
    try {
      const token = localStorage.getItem("access_token");

      const response = await fetch(
        `http://localhost:8000/api/v1/interactions/posts/${postId}/comments`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setComments(data.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch comments:", error);
    }
  };

  const handleAddComment = async () => {
    if (!selectedPost || !commentText.trim()) return;

    try {
      const token = localStorage.getItem("access_token");

      const response = await fetch(
        `http://localhost:8000/api/v1/interactions/posts/${selectedPost.id}/comments`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ content: commentText }),
        }
      );

      if (response.ok) {
        toast.success("Comment added");

        setCommentText("");

        fetchComments(selectedPost.id);

        setPosts((prevPosts) =>
          prevPosts.map((post) =>
            post.id === selectedPost.id
              ? {
                  ...post,
                  comments_count: post.comments_count + 1,
                }
              : post
          )
        );
      }
    } catch (error) {
      toast.error("Failed to add comment");
    }
  };

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author_name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      !selectedCategory ||
      post.categories.some((cat) => cat.id === selectedCategory);

    return matchesSearch && matchesCategory;
  });

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Stack spacing={4}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Box>
            <Typography
              variant="h4"
              fontWeight={700}
              gutterBottom
            >
              Discover Content
            </Typography>

            <Typography
              variant="body1"
              color="text.secondary"
            >
              Explore posts from authors around the world
            </Typography>
          </Box>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Paper
            elevation={0}
            sx={{
              p: 2,
              borderRadius: 3,
              border: (theme) => `1px solid ${theme.palette.divider}`,
            }}
          >
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={2}
            >
              <TextField
                size="small"
                placeholder="Search posts by title or author..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon color="action" />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": { borderRadius: 2 },
                }}
              />

              <Stack
                direction="row"
                spacing={1}
                sx={{ flexWrap: "wrap" }}
              >
                <Chip
                  label="All"
                  onClick={() => setSelectedCategory(null)}
                  color={selectedCategory === null ? "primary" : "default"}
                  clickable
                />

                {categories.map((category) => (
                  <Chip
                    key={category.id}
                    label={category.name}
                    onClick={() => setSelectedCategory(category.id)}
                    color={
                      selectedCategory === category.id
                        ? "primary"
                        : "default"
                    }
                    clickable
                  />
                ))}
              </Stack>
            </Stack>
          </Paper>
        </motion.div>

        <Grid
          container
          spacing={3}
        >
          {filteredPosts.length === 0 && !loading && (
            <Grid size={{ xs: 12 }}>
              <Paper
                elevation={0}
                sx={{
                  p: 8,
                  borderRadius: 3,
                  textAlign: "center",
                  border: (theme) => `1px solid ${theme.palette.divider}`,
                }}
              >
                <Typography
                  variant="h5"
                  gutterBottom
                >
                  No posts found
                </Typography>

                <Typography color="text.secondary">
                  {searchQuery
                    ? "Try adjusting your search or filters"
                    : "Check back later for new content"}
                </Typography>
              </Paper>
            </Grid>
          )}

          {filteredPosts.map((post, index) => (
            <Grid
              key={post.id}
              size={{ xs: 12, md: 6 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card
                  elevation={0}
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    borderRadius: 3,
                    border: (theme) => `1px solid ${theme.palette.divider}`,
                    transition: "all 0.3s",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                    },
                  }}
                >
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Stack
                      direction="row"
                      spacing={2}
                      alignItems="center"
                      mb={2}
                    >
                      <Avatar sx={{ bgcolor: "primary.main" }}>
                        {post.author_name?.charAt(0).toUpperCase()}
                      </Avatar>

                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="subtitle2"
                          fontWeight={600}
                        >
                          {post.author_name}
                        </Typography>

                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          {formatDistanceToNow(
                            new Date(post.published_at),
                            { addSuffix: true }
                          )}
                        </Typography>
                      </Box>

                      <IconButton size="small">
                        <MoreIcon />
                      </IconButton>
                    </Stack>

                    <Typography
                      variant="h5"
                      fontWeight={700}
                      gutterBottom
                      sx={{
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {post.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        mb: 2,
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        lineHeight: 1.6,
                      }}
                    >
                      {post.content[0]?.data?.columns?.[0]?.blocks?.[0]?.data
                        ?.text || "No content preview available"}
                    </Typography>

                    <Stack
                      direction="row"
                      spacing={1}
                      flexWrap="wrap"
                      gap={1}
                    >
                      {post.categories.map((category) => (
                        <Chip
                          key={category.id}
                          label={category.name}
                          size="small"
                          sx={{
                            background: "rgba(59, 130, 246, 0.1)",
                            color: "#3b82f6",
                          }}
                        />
                      ))}

                      {post.tags.slice(0, 2).map((tag) => (
                        <Chip
                          key={tag.id}
                          label={tag.name}
                          size="small"
                          variant="outlined"
                          sx={{
                            borderColor: "rgba(139, 92, 246, 0.3)",
                            color: "#8b5cf6",
                          }}
                        />
                      ))}
                    </Stack>
                  </CardContent>

                  <CardActions sx={{ px: 2, pb: 2 }}>
                    <Stack
                      direction="row"
                      spacing={2}
                      alignItems="center"
                      sx={{ width: "100%" }}
                    >
                      <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                      >
                        <IconButton
                          size="small"
                          onClick={() => handleLike(post.id)}
                          sx={{
                            color: post.liked_by_user
                              ? "#ef4444"
                              : "text.secondary",
                          }}
                        >
                          {post.liked_by_user ? (
                            <FavoriteIcon fontSize="small" />
                          ) : (
                            <FavoriteBorderIcon fontSize="small" />
                          )}
                        </IconButton>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                        >
                          {post.likes_count}
                        </Typography>
                      </Stack>

                      <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                      >
                        <IconButton
                          size="small"
                          onClick={() => {
                            handleViewPost(post.id);
                            setCommentDialog(true);
                          }}
                        >
                          <ChatIcon fontSize="small" />
                        </IconButton>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                        >
                          {post.comments_count}
                        </Typography>
                      </Stack>

                      <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        sx={{ ml: "auto" }}
                      >
                        <VisibilityIcon
                          fontSize="small"
                          color="action"
                        />

                        <Typography
                          variant="body2"
                          color="text.secondary"
                        >
                          {post.views_count}
                        </Typography>
                      </Stack>

                      <IconButton size="small">
                        <BookmarkIcon fontSize="small" />
                      </IconButton>

                      <IconButton size="small">
                        <ShareIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </CardActions>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Stack>

      <Dialog
        open={commentDialog}
        onClose={() => setCommentDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Typography
            variant="h5"
            fontWeight={700}
          >
            Comments
          </Typography>
        </DialogTitle>

        <DialogContent dividers>
          <Stack spacing={2}>
            {comments.length === 0 && (
              <Typography
                variant="body2"
                color="text.secondary"
                textAlign="center"
                py={4}
              >
                No comments yet. Be the first to comment!
              </Typography>
            )}

            {comments.map((comment: any) => (
              <Paper
                key={comment.id}
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: 2,
                  border: (theme) => `1px solid ${theme.palette.divider}`,
                }}
              >
                <Stack
                  direction="row"
                  spacing={2}
                >
                  <Avatar sx={{ bgcolor: "secondary.main", width: 32, height: 32 }}>
                    {comment.author_name?.charAt(0).toUpperCase()}
                  </Avatar>

                  <Box sx={{ flex: 1 }}>
                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                      mb={0.5}
                    >
                      <Typography
                        variant="subtitle2"
                        fontWeight={600}
                      >
                        {comment.author_name}
                      </Typography>

                      <Typography
                        variant="caption"
                        color="text.secondary"
                      >
                        {formatDistanceToNow(
                          new Date(comment.created_at),
                          { addSuffix: true }
                        )}
                      </Typography>
                    </Stack>

                    <Typography variant="body2">
                      {comment.content}
                    </Typography>
                  </Box>
                </Stack>
              </Paper>
            ))}
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <TextField
            size="small"
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            fullWidth
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                handleAddComment();
              }
            }}
          />

          <Button
            variant="contained"
            onClick={handleAddComment}
            disabled={!commentText.trim()}
          >
            Post
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}