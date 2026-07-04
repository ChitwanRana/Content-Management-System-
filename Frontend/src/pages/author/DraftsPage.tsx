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
  Drafts,
  Edit,
  Publish,
  Delete,
} from "@mui/icons-material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { cmsService } from "../../services/cmsService";
import type { Post } from "../../types/cms.types";
import PageHeader from "../../components/ui/PageHeader";
import EmptyState from "../../components/ui/EmptyState";

export default function DraftsPage() {
  const [drafts, setDrafts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadDrafts = async () => {
    try {
      const data = await cmsService.getMyDrafts();
      setDrafts(data);
    } catch {
      toast.error("Failed to load drafts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadDrafts();
  }, []);

  const handlePublish = async (postId: string) => {
    try {
      await cmsService.publishPost(postId);
      setDrafts((previous) => previous.filter((draft) => draft.id !== postId));
    } catch (error: any) {
      const message = error?.response?.data?.detail?.error?.message;
      toast.error(message ?? "Publish failed");
    }
  };

  const handleDelete = async (postId: string) => {
    try {
      await cmsService.deletePost(postId);
      setDrafts((previous) => previous.filter((draft) => draft.id !== postId));
      toast.success("Draft deleted");
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <Box>
      <PageHeader
        title="My Drafts"
        subtitle={`${drafts.length} draft${drafts.length !== 1 ? "s" : ""}`}
        action={
          <Button variant="contained" size="small" onClick={() => navigate("/app/workspace")}>
            New Draft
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
      ) : drafts.length === 0 ? (
        <EmptyState
          icon={Drafts}
          title="No drafts yet"
          description="Create a new post from the workspace — your drafts will appear here automatically."
          actionLabel="Create Post"
          onAction={() => navigate("/app/workspace")}
        />
      ) : (
        <Grid container spacing={1.5}>
          {drafts.map((post) => (
            <Grid size={{ xs: 12 }} key={post.id}>
              <Card
                sx={{
                  borderRadius: 3,
                  transition: "all 0.25s ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: (t) => t.customShadows.cardHover,
                  },
                }}
              >
                <CardContent sx={{ p: 2 }}>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.5 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      {post.title || "Untitled Draft"}
                    </Typography>
                    <Box sx={{ px: 1, py: 0.25, borderRadius: 1, bgcolor: alpha("#64748b", 0.1), color: "text.secondary" }}>
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>Draft</Typography>
                    </Box>
                  </Box>

                  <Typography variant="caption" color="text.secondary">
                    Last edited {new Date(post.updated_at).toLocaleDateString()} {new Date(post.updated_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-end",
                      gap: 0.75,
                      mt: 2,
                      pt: 1.5,
                      borderTop: "1px solid",
                      borderColor: "divider",
                    }}
                  >
                    <Button
                      size="small"
                      variant="outlined"
                      color="inherit"
                      startIcon={<Edit sx={{ fontSize: 16 }} />}
                      onClick={() => navigate(`/app/workspace/editor/${post.id}`)}
                      sx={{ fontSize: "0.75rem" }}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      color="success"
                      startIcon={<Publish sx={{ fontSize: 16 }} />}
                      onClick={() => handlePublish(post.id)}
                      sx={{ fontSize: "0.75rem" }}
                    >
                      Publish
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
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}