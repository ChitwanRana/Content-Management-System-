import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
  alpha,
  Skeleton,
  Grid,
} from "@mui/material";
import {
  Article,
  Delete,
  Unpublished,
} from "@mui/icons-material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { cmsService } from "../../services/cmsService";
import { getAvatarUrl } from "../../utils/avatar";
import type { Post } from "../../types/cms.types";
import PageHeader from "../../components/ui/PageHeader";
import EmptyState from "../../components/ui/EmptyState";

export default function MyContentPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadPosts = async () => {
    try {
      const data = await cmsService.getMyPublished();
      setPosts(data);
    } catch {
      toast.error("Failed to load content");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadPosts();
  }, []);

  const handleDelete = async (postId: string) => {
    try {
      await cmsService.deletePost(postId);
      setPosts((previous) => previous.filter((post) => post.id !== postId));
      toast.success("Post deleted");
    } catch {
      toast.error("Delete failed");
    }
  };

  const handleUnpublish = async (postId: string) => {
    try {
      await cmsService.unpublishPost(postId);
      setPosts((previous) => previous.filter((post) => post.id !== postId));
      toast.success("Moved back to draft");
    } catch {
      toast.error("Unpublish failed");
    }
  };

  return (
    <Box>
      <PageHeader
        title="My Content"
        subtitle={`${posts.length} published ${posts.length === 1 ? "post" : "posts"}`}
        action={
          <Button variant="contained" size="small" onClick={() => navigate("/app/workspace")}>
            Create Post
          </Button>
        }
      />

      {loading ? (
        <Grid container spacing={1.5}>
          {Array.from({ length: 3 }).map((_, i) => (
            <Grid size={{ xs: 12 }} key={i}>
              <Skeleton variant="rounded" height={200} sx={{ borderRadius: 2 }} />
            </Grid>
          ))}
        </Grid>
      ) : posts.length === 0 ? (
        <EmptyState
          icon={Article}
          title="No published posts yet"
          description="Create a post from your workspace and publish it to see it here."
          actionLabel="Go to Workspace"
          onAction={() => navigate("/app/workspace")}
        />
      ) : (
        <Grid container spacing={1.5}>
          {posts.map((post) => {
            const authorAvatar = getAvatarUrl({
              avatar_url: post.author_avatar_url,
              avatar_id: post.author_avatar_id,
            });
            return (
              <Grid size={{ xs: 12 }} key={post.id}>
                <Card
                  sx={{
                    borderRadius: 3,
                    transition: "all 0.25s ease",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      boxShadow: (t) => t.customShadows.cardHover,
                      borderColor: (t) => alpha(t.palette.primary.main, 0.3),
                    },
                  }}
                >
                  <CardContent sx={{ p: 2 }}>
                    {/* Header */}
                    <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", mb: 1.5 }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <Box
                          component="img"
                          src={authorAvatar}
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                          sx={{
                            width: 36,
                            height: 36,
                            borderRadius: "50%",
                            objectFit: "cover",
                            flexShrink: 0,
                          }}
                        />
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            {post.author_name ?? "Author"}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {new Date(post.updated_at).toLocaleDateString()}
                          </Typography>
                        </Box>
                      </Box>

                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                        {post.is_deleted ? (
                          <Typography variant="caption" sx={{ color: "warning.main", fontWeight: 500 }}>
                            Removed
                          </Typography>
                        ) : (
                          <Box sx={{ px: 1, py: 0.25, borderRadius: 1, bgcolor: alpha("#10b981", 0.1), color: "success.main" }}>
                            <Typography variant="caption" sx={{ fontWeight: 600 }}>Published</Typography>
                          </Box>
                        )}
                      </Box>
                    </Box>

                    {/* Title */}
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 600,
                        mb: 1,
                        fontSize: "1.05rem",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {post.title}
                    </Typography>

                    {/* Actions */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        gap: 0.75,
                        mt: 1.5,
                        pt: 1.5,
                        borderTop: "1px solid",
                        borderColor: "divider",
                      }}
                    >
                      <Button
                        size="small"
                        variant="outlined"
                        color="inherit"
                        startIcon={<Unpublished sx={{ fontSize: 16 }} />}
                        onClick={() => handleUnpublish(post.id)}
                        sx={{ fontSize: "0.75rem" }}
                      >
                        Move to Draft
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        color="error"
                        startIcon={<Delete sx={{ fontSize: 16 }} />}
                        onClick={() => handleDelete(post.id)}
                        sx={{ fontSize: "0.75rem" }}
                      >
                        Delete
                      </Button>
                      {!post.is_deleted && (
                        <Button
                          size="small"
                          variant="text"
                          onClick={() => navigate(`/app/posts/${post.id}`)}
                          sx={{ fontSize: "0.75rem", fontWeight: 600 }}
                        >
                          View
                        </Button>
                      )}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}
    </Box>
  );
}