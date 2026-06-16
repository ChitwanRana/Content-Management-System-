import {
  Avatar,
  Card,
  CardContent,
  CardActions,
  Typography,
  Stack,
  Button,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ChatBubbleOutline from "@mui/icons-material/ChatBubbleOutlineOutlined";
import FlagOutlinedIcon from "@mui/icons-material/FlagOutlined";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import QuestionAnswerIcon from "@mui/icons-material/QuestionAnswer";
import MoreVertIcon from "@mui/icons-material/MoreVert";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { getAvatarUrl } from "../../../utils/avatar";
import type { Post } from "../../../types/cms.types";

import PostPreview from "./PostPreview";
import SummarizeDialog from "./SummarizeDialog";
import AskQuestionDialog from "./AskQuestionDialog";

interface Props {
  post: Post;
}

export default function PostCardItem({ post }: Props) {
  const navigate = useNavigate();

  const authorAvatar = getAvatarUrl({
    avatar_url: post.author_avatar_url,
    avatar_id: post.author_avatar_id,
  });

  const [summarizeOpen, setSummarizeOpen] = useState(false);
  const [askQuestionOpen, setAskQuestionOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const menuOpen = Boolean(anchorEl);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Card
        sx={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          borderRadius: 3,
          boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          border: "1px solid #eef2f6",
          transition: "all 0.2s ease-in-out",
          "&:hover": {
            boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
            transform: "translateY(-2px)",
          },
        }}
      >
        <CardContent
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
          }}
        >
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

          <Typography
            variant="h6"
            mb={2}
            sx={{
              fontWeight: 700,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {post.title}
          </Typography>

          <div style={{ marginTop: "auto", width: "100%" }}>
            <PostPreview sections={post.content} />
          </div>
        </CardContent>

        <CardActions
          sx={{
            p: 2,
            pt: 1,
            borderTop: "1px solid #f1f5f9",
            justifyContent: "space-between",
          }}
        >
          <Stack direction="row" spacing={1}>
            <Button
              size="small"
              startIcon={<FavoriteBorderIcon />}
              sx={{
                color: "text.secondary",
                textTransform: "none",
              }}
            >
              {post.like_count ?? 0}
            </Button>

            <Button
              size="small"
              startIcon={<ChatBubbleOutline />}
              sx={{
                color: "text.secondary",
                textTransform: "none",
              }}
            >
              {post.comment_count ?? 0}
            </Button>

            <IconButton
              size="small"
              sx={{ color: "text.secondary" }}
            >
              <FlagOutlinedIcon fontSize="small" />
            </IconButton>

            <IconButton
              size="small"
              onClick={handleMenuOpen}
              sx={{ color: "text.secondary" }}
            >
              <MoreVertIcon fontSize="small" />
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              open={menuOpen}
              onClose={handleMenuClose}
              transformOrigin={{
                horizontal: "right",
                vertical: "top",
              }}
              anchorOrigin={{
                horizontal: "right",
                vertical: "bottom",
              }}
            >
              <MenuItem
                onClick={() => {
                  handleMenuClose();
                  setSummarizeOpen(true);
                }}
                sx={{ gap: 1.5 }}
              >
                <AutoAwesomeIcon
                  fontSize="small"
                  color="primary"
                />
                <Typography variant="body2">
                  Summarize
                </Typography>
              </MenuItem>

              <MenuItem
                onClick={() => {
                  handleMenuClose();
                  setAskQuestionOpen(true);
                }}
                sx={{ gap: 1.5 }}
              >
                <QuestionAnswerIcon
                  fontSize="small"
                  color="secondary"
                />
                <Typography variant="body2">
                  Ask Question
                </Typography>
              </MenuItem>
            </Menu>
          </Stack>

          <Button
            size="small"
            variant="text"
            onClick={() =>
              navigate(`/app/posts/${post.id}`)
            }
            sx={{
              fontWeight: 600,
              textTransform: "none",
            }}
          >
            View
          </Button>
        </CardActions>
      </Card>

      <SummarizeDialog
        open={summarizeOpen}
        onClose={() => setSummarizeOpen(false)}
        postId={post.id}
        postTitle={post.title}
      />

      <AskQuestionDialog
        open={askQuestionOpen}
        onClose={() => setAskQuestionOpen(false)}
        postId={post.id}
        postTitle={post.title}
      />
    </>
  );
}