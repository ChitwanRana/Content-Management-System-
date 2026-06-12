import { Avatar, Paper, Stack, Typography, IconButton } from "@mui/material";
import FlagOutlinedIcon from "@mui/icons-material/FlagOutlined";
import type { Comment } from "../../../types/interaction.types";

interface Props {
  comment: Comment;
  onReport: (comment: Comment) => void;
}

export default function CommentItem({ comment, onReport }: Props) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
      }}
    >
      <Stack direction="row" spacing={2}>
        <Avatar src={comment.user_detail?.avatar_url ?? undefined}>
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
