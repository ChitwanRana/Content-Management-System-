import {
  Avatar,
  Card,
  CardContent,
  CardActions,
  Typography,
  Stack,
  Button,
} from "@mui/material";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ChatBubbleOutline from '@mui/icons-material/ChatBubbleOutlineOutlined';
import FlagOutlinedIcon from "@mui/icons-material/FlagOutlined";
import { getAvatarUrl } from "../../../utils/avatar";
import { useNavigate } from "react-router-dom";
import type { Post } from "../../../types/cms.types";
import PostPreview from "./PostPreview";

interface Props {
  post: Post;
}

export default function PostCardItem({ post }: Props) {
  const navigate = useNavigate();
  const authorAvatar = getAvatarUrl({
    avatar_url: post.author_avatar_url,
    avatar_id: post.author_avatar_id,
  });
  return (
    <Card
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        borderRadius: 3,
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        border: "1px solid #eef2f6",
      }}
    >
      {/* Top Body Area: flexGrow pushes the CardActions footer to the absolute bottom */}
      <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
        {/* User Profile Header */}
        <Stack direction="row" spacing={2} mb={2} alignItems="center">
          <Avatar src={authorAvatar}>
            {post.author_name?.[0]}
          </Avatar>

          <div>
            <Typography fontWeight={600}>
              {post.author_name ?? "Author"}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {new Date(post.created_at).toLocaleDateString()}
            </Typography>
          </div>
        </Stack>

        {/* Post Title with clamp to avoid broken row lines */}
        <Typography 
          variant="h6" 
          mb={2}
          sx={{
            fontWeight: 700,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden"
          }}
        >
          {post.title}
        </Typography>

        {/* Dynamic content rendering with bottom auto-margin protection */}
        <div style={{ marginTop: "auto", width: "100%" }}>
          <PostPreview sections={post.content} />
        </div>
      </CardContent>

      {/* Bottom Actions Row: Stays perfectly pinned down across all columns */}
      <CardActions 
        sx={{ 
          p: 2, 
          pt: 1, 
          borderTop: "1px solid #f1f5f9", 
          justifyContent: "space-between" 
        }}
      >
        <Stack direction="row" spacing={1}>
          <Button size="small" startIcon={<FavoriteBorderIcon />} sx={{ color: "text.secondary", textTransform: "none" }}>
            {post.like_count ?? 0}
          </Button>

          <Button size="small" startIcon={<ChatBubbleOutline />} sx={{ color: "text.secondary", textTransform: "none" }}>
            {post.comment_count ?? 0}
          </Button>

          <Button size="small" startIcon={<FlagOutlinedIcon />} sx={{ color: "text.secondary", textTransform: "none" }}>
            Report
          </Button>
        </Stack>

        <Button 
          size="small"
          variant="text" 
          onClick={() => navigate(`/app/posts/${post.id}`)}
          sx={{ fontWeight: 600, textTransform: "none" }}
        >
          View
        </Button>
      </CardActions>
    </Card>
  );
}