import {
  Avatar,
  Box,
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  alpha,
  useTheme,
} from "@mui/material";
import {
  FavoriteBorder,
  ChatBubbleOutlineOutlined,
  Visibility,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { getAvatarUrl } from "../../../utils/avatar";
import type { Post } from "../../../types/cms.types";
import PostPreview from "./PostPreview";

interface Props {
  post: Post;
}

export default function PostCardItem({ post }: Props) {
  const navigate = useNavigate();
  const theme = useTheme();

  const authorAvatar = getAvatarUrl({
    avatar_url: post.author_avatar_url,
    avatar_id: post.author_avatar_id,
  });

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 2,
        border: "1px solid",
        borderColor: "divider",
        transition: "all 0.2s ease",
        bgcolor: "background.paper",
        cursor: "pointer",
        "&:hover": {
          borderColor: alpha(theme.palette.primary.main, 0.4),
          boxShadow: `0 4px 20px ${alpha(theme.palette.common.black, 0.08)}`,
          transform: "translateY(-2px)",
        },
      }}
      onClick={() => navigate(`/app/posts/${post.id}`)}
    >
      <CardContent sx={{ p: 2.5 , flexGrow: 1, display: "flex", flexDirection:"column"}}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
          <Avatar
            src={authorAvatar}
            sx={{
              width: 40,
              height: 40,
              border: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
            }}
          >
            {post.author_name?.[0]}
          </Avatar>

          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, lineHeight: 1.3 }}>
              {post.author_name ?? "Author"}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {new Date(post.created_at).toLocaleDateString()}
            </Typography>
          </Box>
        </Box>

        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mb: 1.5,
            fontSize: "1.1rem",
            lineHeight: 1.4,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {post.title}
        </Typography>

        <Box sx={{ width: "100%", minHeight: 80 }}>
          <PostPreview sections={post.content} />
        </Box>
      </CardContent>

      <CardActions
        sx={{
          px: 2.5,
          py: 1.5,
          borderTop: "1px solid",
          borderColor: "divider",
          justifyContent: "space-between",
          bgcolor: alpha(theme.palette.background.default, 0.5),
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <FavoriteBorder sx={{ fontSize: 18, color: "text.secondary" }} />
            <Typography variant="caption" sx={{ fontWeight: 600, color: "text.secondary" }}>
              {post.like_count ?? 0}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
            <ChatBubbleOutlineOutlined sx={{ fontSize: 18, color: "text.secondary" }} />
            <Typography variant="caption" sx={{ fontWeight: 600, color: "text.secondary" }}>
              {post.comment_count ?? 0}
            </Typography>
          </Box>
        </Box>

        <Button
          size="small"
          variant="outlined"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/app/posts/${post.id}`);
          }}
          sx={{
            fontWeight: 600,
            fontSize: "0.75rem",
            textTransform: "none",
            borderRadius: 1.5,
          }}
        >
          View
        </Button>
      </CardActions>
    </Card>
  );
}