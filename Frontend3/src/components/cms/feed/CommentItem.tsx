import { Avatar, Paper, Stack, Typography, IconButton } from "@mui/material";

import {
  DeleteOutlined,
  FlagOutlined as FlagOutlinedIcon,
} from "@mui/icons-material";

import type { Comment } from "../../../types/interaction.types";

import { getAvatarUrl } from "../../../utils/avatar";

interface Props {
  comment: Comment;
  currentUserId: string;
  onReport: (comment: Comment) => void;
  onDelete: (comment: Comment) => void;
}

export default function CommentItem({
  comment,
  currentUserId,
  onReport,
  onDelete,
}: Props) {
  const authorAvatar = getAvatarUrl({
    avatar_url: comment.user_detail?.avatar_url,
    avatar_id: comment.user_detail?.avatar_id,
  });

  const isMyComment = comment.user_id === currentUserId;
  
  console.log("COMMENT_USER",comment.user_id)
    console.log("CURRENT_USER",currentUserId)
    console.log("IS MY COMMENT", comment.user_id===currentUserId)

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
      }}
    >
      <Stack direction="row" spacing={2}>
        <Avatar src={authorAvatar}>{comment.user_detail?.name?.[0]}</Avatar>

        <Stack flex={1}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Stack>
              <Typography fontWeight={600}>
                {comment.user_detail?.name}
              </Typography>

              <Typography variant="caption" color="text.secondary">
                {new Date(comment.created_at).toLocaleString()}
              </Typography>
            </Stack>

            <Stack direction="row">
              {isMyComment ? (
                <IconButton color="error" onClick={() => onDelete(comment)}>
                  <DeleteOutlined />
                </IconButton>
              ) : (
                <IconButton onClick={() => onReport(comment)}>
                  <FlagOutlinedIcon />
                </IconButton>
              )}
            </Stack>
          </Stack>

          <Typography>{comment.content}</Typography>
        </Stack>
      </Stack>
    </Paper>
  );
}
