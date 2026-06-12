import { Stack, TextField, Button } from "@mui/material";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { interactionService } from "../../../services/interactionService";
import type { Comment } from "../../../types/interaction.types";
import CommentItem from "./CommentItem";

interface Props {
  postId: string;
  onReport: (comment: Comment) => void;
  onCommentCreated?:() => void;
}

export default function CommentSection({ postId, onReport, onCommentCreated }: Props) {
  const [comments, setComments] = useState<Comment[]>([]);

  const [content, setContent] = useState("");

  const loadComments = async () => {
    try {
      const data = await interactionService.getComments(postId);

      setComments(data);
    } catch {
      toast.error("Failed loading comments");
    }
  };

  useEffect(() => {
    void loadComments();
  }, [postId]);

  const addComment = async () => {
    if (!content.trim()) {
      return;
    }

    try {
      await interactionService.addComment(postId, content);

      setContent("");

      await loadComments();
    } catch {
      toast.error("Failed posting comment");
    }
  };

  return (
    <Stack spacing={2}>
      <TextField
        multiline
        rows={3}
        label="Comment"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <Button variant="contained" onClick={addComment}>
        Post Comment
      </Button>

      {comments.map((comment) => (
        <CommentItem key={comment.id} comment={comment} onReport={onReport} />
      ))}
    </Stack>
  );
}
