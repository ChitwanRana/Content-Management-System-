import { useState } from 'react';
import { 
  Box, Grid, Card, CardContent, CardMedia, Typography, 
  TextField, MenuItem, Select, FormControl, InputLabel, Button, CardActions 
} from '@mui/material';
import { ThumbUp, Comment, Search } from '@mui/icons-material';
import type { Post } from '../../types/cms.types';
import { StatusIndicator } from '../../components/ui/StatusIndicator';

interface DiscoveryFeedProps {
  initialPosts: Post[];
}

export function DiscoveryFeed({ initialPosts }: DiscoveryFeedProps) {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('latest');

  const filteredPosts = initialPosts
    .filter((post) => post.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'likes') return b.likes_count - a.likes_count;
      if (sortBy === 'comments') return b.comments_count - a.comments_count;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

  return (
    <Box sx={{ p: 4, maxWidth: 1400, margin: '0 auto' }}>
      {/* Search & Filtration Toolbar */}
      <Box sx={{ display: 'flex', gap: 2, mb: 4, flexWrap: 'wrap', alignItems: 'center' }}>
        <TextField
          label="Search posts..."
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          slotProps={{
            input: {
              startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
            },
          }}
          sx={{ flexGrow: 1, minWidth: 250 }}
        />
        
        <FormControl size="small" sx={{ minWidth: 200 }}>
          <InputLabel id="sort-label">Sort By</InputLabel>
          <Select
            labelId="sort-label"
            value={sortBy}
            label="Sort By"
            onChange={(e) => setSortBy(e.target.value)}
          >
            <MenuItem value="latest">Latest Entries</MenuItem>
            <MenuItem value="likes">Most Liked</MenuItem>
            <MenuItem value="comments">Top Commented</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Responsive Grid Layout Matrix */}
      <Grid container spacing={3}>
        {filteredPosts.map((post) => {
          const firstImageBlock = post.content.layout.find((block) => block.type === 'image');
          const previewImage = firstImageBlock?.url || 'https://unsplash.com';

          return (
            /* FIX: Removed 'item' and packed breakpoints inside the 'size' prop */
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={post.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
                <Box sx={{ position: 'absolute', top: 12, right: 12, zIndex: 2 }}>
                  <StatusIndicator status={post.status} />
                </Box>
                
                <CardMedia
                  component="img"
                  height="200"
                  image={previewImage}
                  alt={post.title}
                />
                
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" component="h2" gutterBottom noWrap>
                    {post.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Published on {new Date(post.created_at).toLocaleDateString()}
                  </Typography>
                </CardContent>

                <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2, pt: 0 }}>
                  <Box sx={{ display: 'flex', gap: 2, color: 'text.secondary' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <ThumbUp fontSize="small" />
                      <Typography variant="caption">{post.likes_count}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Comment fontSize="small" />
                      <Typography variant="caption">{post.comments_count}</Typography>
                    </Box>
                  </Box>
                  <Button size="small" variant="outlined">Read Post</Button>
                </CardActions>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
