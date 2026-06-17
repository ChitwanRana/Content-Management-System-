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
      toast.success("Post published");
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
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
          My Drafts
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {drafts.length} draft{drafts.length !== 1 ? "s" : ""}
        </Typography>
      </Box>

      {loading ? (
        <Grid container spacing={1.5}>
          {Array.from({ length: 3 }).map((_, i) => (
            <Grid size={{ xs: 12 }} key={i}>
              <Skeleton variant="rounded" height={200} sx={{ borderRadius: 2 }} />
            </Grid>
          ))}
        </Grid>
      ) : drafts.length === 0 ? (
        <Card sx={{ borderRadius: 2 }}>
          <CardContent sx={{ p: 6, textAlign: "center" }}>
            <Drafts sx={{ fontSize: 48, color: "text.secondary", mb: 1.5 }} />
            <Typography variant="h6" color="text.secondary" sx={{ mb: 0.5 }}>
              No drafts found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Create a new post from the workspace to save drafts here
            </Typography>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={1.5}>
          {drafts.map((post) => (
            <Grid size={{ xs: 12 }} key={post.id}>
              <Card
                sx={{
                  borderRadius: 2,
                  border: "1px solid",
                  borderColor: "divider",
                  transition: "border-color 0.15s ease",
                  "&:hover": {
                    borderColor: alpha("#2563eb", 0.3),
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