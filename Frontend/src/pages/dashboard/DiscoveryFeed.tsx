// src/pages/dashboard/DiscoveryFeed.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Grid, Card, CardContent, CardMedia, Typography, Button, CardActions, Alert, TextField, MenuItem, FormControl, InputLabel, Select } from '@mui/material';
import { AddBox, Search, ThumbUp, Comment } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

export function DiscoveryFeed() {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('latest');

  // Hardened structured mockup post model layout array
  const [posts] = useState([
    {
      id: 'post-uuid-101',
      title: 'Building Scalable Frontends using React & MUI Architecture',
      summary: 'A definitive operational blueprint separating type scopes, presentation components, and global Redux machines.',
      date: '2026-05-28T12:00:00Z',
      likes_count: 84,
      comments_count: 12,
      img: 'https://unsplash.com'
    }
  ]);

  return (
    <Box sx={{ p: 4, maxWidth: 1400, margin: '0 auto' }}>
      
      {/* Dynamic welcome callout strip - displays only if user logged-in successfully */}
      {isAuthenticated && (
        <Alert 
          severity="success" 
          action={
            <Button color="inherit" size="small" startIcon={<AddBox />} onClick={() => navigate('/dashboard')}>
              Launch Editor
            </Button>
          }
          sx={{ mb: 4, borderRadius: 3, fontWeight: 500 }}
        >
          Welcome back, {user?.profile?.name || 'Author'}! You are authenticated. Tap Launch Editor to manage your JSONB workspace.
        </Alert>
      )}

      {/* Discovery Tool Controls Panel Matrix */}
      <Box sx={{ display: 'flex', gap: 2, mb: 4, flexWrap: 'wrap', alignItems: 'center' }}>
        <TextField
          label="Search posts by title..."
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{ startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} /> }}
          sx={{ flexGrow: 1, minWidth: 260 }}
        />
        
        <FormControl size="small" sx={{ minWidth: 200 }}>
          <InputLabel id="sort-criteria-label">Sort By</InputLabel>
          <Select labelId="sort-criteria-label" value={sortBy} label="Sort By" onChange={(e) => setSortBy(e.target.value)}>
            <MenuItem value="latest">Latest Entries</MenuItem>
            <MenuItem value="likes">Most Liked</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* High-Density Responsive CSS Grid Card Array */}
      <Grid container spacing={3}>
        {posts
          .filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
          .map((post) => (
            <Grid item xs={12} sm={6} md={4} key={post.id}>
              <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3 }}>
                <CardMedia component="img" height="180" image={post.img} alt={post.title} />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" fontWeight={700} gutterBottom noWrap>{post.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {post.summary}
                  </Typography>
                  <Typography variant="caption" color="text.disabled">
                    Published {new Date(post.date).toLocaleDateString()}
                  </Typography>
                </CardContent>
                <CardActions sx={{ px: 2, pb: 2, justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', gap: 1.5, color: 'text.secondary' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}><ThumbUp fontSize="none" sx={{ fontSize: 16 }} /><Typography variant="caption">{post.likes_count}</Typography></Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}><Comment fontSize="none" sx={{ fontSize: 16 }} /><Typography variant="caption">{post.comments_count}</Typography></Box>
                  </Box>
                  <Button size="small" variant="outlined" sx={{ borderRadius: 1.5, textTransform: 'none', fontWeight: 600 }}>Read Article</Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
      </Grid>
    </Box>
  );
}
