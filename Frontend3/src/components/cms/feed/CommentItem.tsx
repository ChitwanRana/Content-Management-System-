import { Avatar, Paper, Stack, Typography, IconButton } from "@mui/material";
import FlagOutlinedIcon from "@mui/icons-material/FlagOutlined";
import type { Comment } from "../../../types/interaction.types";
import { getAvatarUrl } from "../../../utils/avatar";

interface Props {
  comment: Comment;
  onReport: (comment: Comment) => void;
}

export default function CommentItem({ comment, onReport }: Props) {

  const authorAvatar = getAvatarUrl({
    avatar_url: comment.user_detail?.avatar_url,
    avatar_id: comment.user_detail?.avatar_id,
  });

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
      }}
    >
      <Stack direction="row" spacing={2}>
        <Avatar src={authorAvatar}>
          {comment.user_detail?.name?.[0]}
        </Avatar>

        <Stack flex={1}>
          <Stack direction="row" justifyContent="space-between">
            <Typography fontWeight={600}>
              {comment.user_detail?.name}
            </Typography>

            <IconButton onClick={() => onReport(comment)}>
              <FlagOutlinedIcon />
            </IconButton>
          </Stack>

          <Typography>{comment.content}</Typography>
        </Stack>
      </Stack>
    </Paper>
  );
}
