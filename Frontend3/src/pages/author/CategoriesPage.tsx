import {
  Box,
  Paper,
  Stack,
  Typography,
  TextField,
  CircularProgress,
  Autocomplete,
  Chip,
  Grid,
} from "@mui/material";

import { useEffect, useMemo, useState } from "react";

import toast from "react-hot-toast";

import { cmsService } from "../../services/cmsService";

import PostCardItem from "../../components/cms/feed/PostCardItem";

import type { Category, Post, Tag } from "../../types/cms.types";

export default function CategoriesPage() {
  const [posts, setPosts] = useState<Post[]>([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);

  const [selectedTags, setSelectedTags] = useState<Tag[]>([]);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await cmsService.getPublishedPosts();

        setPosts(data);
      } catch {
        toast.error("Failed to load posts");
      } finally {
        setLoading(false);
      }
    };

    void loadPosts();
  }, []);

  const allCategories = useMemo(() => {
    const map = new Map<string, Category>();

    posts.forEach((post) => {
      post.categories?.forEach((category) => {
        map.set(category.id, category);
      });
    });

    return Array.from(map.values());
  }, [posts]);

  const allTags = useMemo(() => {
    const map = new Map<string, Tag>();

    posts.forEach((post) => {
      post.tags?.forEach((tag) => {
        map.set(tag.id, tag);
      });
    });

    return Array.from(map.values());
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch = post.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.every((selectedCategory) =>
          post.categories?.some(
            (category) => category.id === selectedCategory.id,
          ),
        );

      const matchesTag =
        selectedTags.length === 0 ||
        selectedTags.every((selectedTag) =>
          post.tags?.some((tag) => tag.id === selectedTag.id),
        );

      return matchesSearch && matchesCategory && matchesTag;
    });
  }, [posts, search, selectedCategories, selectedTags]);

  if (loading) {
    return (
      <Box p={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box p={4}>
      <Stack spacing={4}>
        <Typography variant="h4">Discover Content</Typography>

        <Paper
          sx={{
            p: 3,
          }}
        >
          <Stack spacing={3}>
            <TextField
              fullWidth
              label="Search posts"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <Autocomplete
              multiple
              options={allCategories}
              getOptionLabel={(option) => option.name}
              value={selectedCategories}
              onChange={(_, value) => setSelectedCategories(value)}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => (
                  <Chip
                    label={option.name}
                    {...getTagProps({
                      index,
                    })}
                    key={option.id}
                  />
                ))
              }
              renderInput={(params) => (
                <TextField {...params} label="Categories" />
              )}
            />

            <Autocomplete
              multiple
              options={allTags}
              getOptionLabel={(option) => option.name}
              value={selectedTags}
              onChange={(_, value) => setSelectedTags(value)}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => (
                  <Chip
                    label={option.name}
                    {...getTagProps({
                      index,
                    })}
                    key={option.id}
                  />
                ))
              }
              renderInput={(params) => <TextField {...params} label="Tags" />}
            />
          </Stack>
        </Paper>

        {filteredPosts.length === 0 ? (
          <Paper
            sx={{
              p: 4,
            }}
          >
            <Typography>No posts found.</Typography>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {filteredPosts.map((post) => (
              <Grid
                key={post.id}
                size={{
                  xs: 12,
                  md: 6,
                  lg: 4,
                }}
              >
                <PostCardItem post={post} />
              </Grid>
            ))}
          </Grid>
        )}
      </Stack>
    </Box>
  );
}
