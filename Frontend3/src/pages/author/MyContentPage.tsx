import {
  Box,
  Stack,
  Typography,
  CircularProgress,
} from "@mui/material";

import {
  useEffect,
  useState,
} from "react";

import toast from "react-hot-toast";

import {
  cmsService,
} from "../../services/cmsService";

import PostCard from "../../components/cms/post/PostCard";

import type {
  Post,
} from "../../types/cms.types";

export default function MyContentPage() {
  const [
    posts,
    setPosts,
  ] = useState<Post[]>([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const loadPosts =
    async () => {
      try {
        const data =
          await cmsService.getMyPublished();

        setPosts(data);
      } catch {
        toast.error(
          "Failed to load content"
        );
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    void loadPosts();
  }, []);

  const handleDelete =
    async (
      postId: string
    ) => {
      try {
        await cmsService.deletePost(
          postId
        );

        setPosts(
          previous =>
            previous.filter(
              post =>
                post.id !==
                postId
            )
        );

        toast.success(
          "Post deleted"
        );
      } catch {
        toast.error(
          "Delete failed"
        );
      }
    };

  const handleUnpublish =
    async (
      postId: string
    ) => {
      try {
        await cmsService.unpublishPost(
          postId
        );

        setPosts(
          previous =>
            previous.filter(
              post =>
                post.id !==
                postId
            )
        );

        toast.success(
          "Moved back to draft"
        );
      } catch {
        toast.error(
          "Unpublish failed"
        );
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
        <Typography variant="h4">
          My Content
        </Typography>

        {posts.length === 0 ? (
          <Typography>
            No published posts.
          </Typography>
        ) : (
          posts.map(
            post => (
              <PostCard
                key={post.id}
                post={post}
                showEdit={false}
                showDelete
                showUnpublish
                onDelete={
                  handleDelete
                }
                onUnpublish={
                  handleUnpublish
                }
              />
            )
          )
        )}
      </Stack>
    </Box>
  );
}