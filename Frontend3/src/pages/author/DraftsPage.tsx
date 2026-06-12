import { Box, Stack, Typography, CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { cmsService } from "../../services/cmsService";
import PostCard from "../../components/cms/post/PostCard";
import type { Post } from "../../types/cms.types";

export default function DraftsPage() {
  const [drafts, setDrafts] = useState<Post[]>([]);

  const [loading, setLoading] = useState(true);

  const loadDrafts = async () => {
    try {
      const data = await cmsService.getMyDrafts();
      console.log("DRAFTS API RESPONSE",data)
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

  if (loading) {
    return (
      <Box p={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box p={4}>
      <Stack spacing={3}>
        <Typography variant="h4">My Drafts</Typography>

        {drafts.length === 0 ? (
          <Typography>No drafts found.</Typography>
        ) : (
          drafts.map((draft) => (
            <PostCard
              key={draft.id}
              post={draft}
              showEdit
              showPublish
              showDelete
              onPublish={handlePublish}
              onDelete={handleDelete}
            />
          ))
        )}
      </Stack>
    </Box>
  );
}
