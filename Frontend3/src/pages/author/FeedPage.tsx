// import { Box, Stack, Typography, CircularProgress } from "@mui/material";

// import { useEffect, useState, useCallback } from "react";

// import toast from "react-hot-toast";

// import PostCardItem from "../../components/cms/feed/PostCardItem";

// import { cmsService } from "../../services/cmsService";

// import type { Post } from "../../types/cms.types";

// const PAGE_SIZE = 10;

// export default function FeedPage() {
//   const [posts, setPosts] = useState<Post[]>([]);

//   const [loading, setLoading] = useState(true);

//   const [loadingMore, setLoadingMore] = useState(false);

//   const [hasMore, setHasMore] = useState(true);

//   const loadPosts = useCallback(async (skip: number, append = false) => {
//     try {
//       const data = await cmsService.getPublishedPosts(skip, PAGE_SIZE);

//       if (data.length < PAGE_SIZE) {
//         setHasMore(false);
//       }

//       if (append) {
//         setPosts((previous) => [...previous, ...data]);
//       } else {
//         setPosts(data);
//       }
//     } catch {
//       toast.error("Failed to load feed");
//     } finally {
//       setLoading(false);

//       setLoadingMore(false);
//     }
//   }, []);

//   useEffect(() => {
//     void loadPosts(0);
//   }, [loadPosts]);

//   useEffect(() => {
//     const handleScroll = () => {
//       if (loadingMore || !hasMore) {
//         return;
//       }

//       const nearBottom =
//         window.innerHeight + window.scrollY >= document.body.offsetHeight - 300;

//       if (nearBottom) {
//         setLoadingMore(true);

//         void loadPosts(posts.length, true);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);

//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [posts.length, loadingMore, hasMore, loadPosts]);

//   if (loading) {
//     return (
//       <Box p={4}>
//         <CircularProgress />
//       </Box>
//     );
//   }

//   return (
//     <Box
//       sx={{
//         maxWidth: 900,
//         mx: "auto",
//         p: 4,
//       }}
//     >
//       <Stack spacing={3}>
//         <Typography variant="h4">Feed</Typography>

//         {posts.map((post) => (
//           <PostCardItem key={post.id} post={post} />
//         ))}

//         {loadingMore && (
//           <Box textAlign="center" py={2}>
//             <CircularProgress />
//           </Box>
//         )}

//         {!hasMore && (
//           <Typography align="center" color="text.secondary">
//             You've reached the end.
//           </Typography>
//         )}
//       </Stack>
//     </Box>
//   );
// }
import {
  Box,
  Stack,
  Typography,
  CircularProgress,
  TextField,
  MenuItem,
  Paper,
} from "@mui/material";

import { useEffect, useState, useCallback } from "react";

import toast from "react-hot-toast";

import PostCardItem from "../../components/cms/feed/PostCardItem";

import { cmsService } from "../../services/cmsService";

import type { Post } from "../../types/cms.types";

const PAGE_SIZE = 10;

export default function FeedPage() {
  const [posts, setPosts] = useState<Post[]>([]);

  const [loading, setLoading] = useState(true);

  const [loadingMore, setLoadingMore] = useState(false);

  const [hasMore, setHasMore] = useState(true);

  const [sort, setSort] = useState("latest");

  const [search, setSearch] = useState("");

  const loadPosts = useCallback(
    async (
      skip: number,
      append = false,
      currentSort = sort,
    ) => {
      try {
        const data =
          await cmsService.getPublishedPosts(
            skip,
            PAGE_SIZE,
            currentSort,
          );

        if (data.length < PAGE_SIZE) {
          setHasMore(false);
        }

        if (append) {
          setPosts((previous) => [
            ...previous,
            ...data,
          ]);
        } else {
          setPosts(data);
        }
      } catch {
        toast.error("Failed to load feed");
      } finally {
        setLoading(false);

        setLoadingMore(false);
      }
    },
    [sort],
  );

  useEffect(() => {
    setLoading(true);

    setHasMore(true);

    void loadPosts(
      0,
      false,
      sort,
    );
  }, [sort, loadPosts]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        loadingMore ||
        !hasMore
      ) {
        return;
      }

      const nearBottom =
        window.innerHeight +
          window.scrollY >=
        document.body.offsetHeight -
          300;

      if (nearBottom) {
        setLoadingMore(true);

        void loadPosts(
          posts.length,
          true,
          sort,
        );
      }
    };

    window.addEventListener(
      "scroll",
      handleScroll,
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll,
      );
  }, [
    posts.length,
    loadingMore,
    hasMore,
    loadPosts,
    sort,
  ]);

  const filteredPosts =
    posts.filter((post) =>
      post.title
        .toLowerCase()
        .includes(
          search.toLowerCase(),
        ),
    );

  if (loading) {
    return (
      <Box p={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        maxWidth: 900,
        mx: "auto",
        p: 4,
      }}
    >
      <Stack spacing={3}>
        <Paper
          sx={{
            p: 3,
            borderRadius: 3,
          }}
        >
          <Stack spacing={2}>
            <Typography variant="h4">
              Global Feed
            </Typography>

            <Typography
              color="text.secondary"
            >
              Discover published content
              from authors
            </Typography>

            <Stack
              direction={{
                xs: "column",
                md: "row",
              }}
              spacing={2}
            >
              <TextField
                fullWidth
                placeholder="Search posts..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value,
                  )
                }
              />

              <TextField
                select
                value={sort}
                sx={{
                  minWidth: 220,
                }}
                onChange={(e) =>
                  setSort(
                    e.target.value,
                  )
                }
              >
                <MenuItem value="latest">
                  Latest
                </MenuItem>

                <MenuItem value="likes">
                  Most Liked
                </MenuItem>

                <MenuItem value="comments">
                  Most Commented
                </MenuItem>

                <MenuItem value="popular">
                  Popular
                </MenuItem>
              </TextField>
            </Stack>
          </Stack>
        </Paper>

        {filteredPosts.map((post) => (
          <PostCardItem
            key={post.id}
            post={post}
          />
        ))}

        {loadingMore && (
          <Box
            textAlign="center"
            py={2}
          >
            <CircularProgress />
          </Box>
        )}

        {!hasMore && (
          <Typography
            align="center"
            color="text.secondary"
          >
            You've reached the end.
          </Typography>
        )}
      </Stack>
    </Box>
  );
}