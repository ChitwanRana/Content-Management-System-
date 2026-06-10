import {
  Card,
  CardContent,
  Stack,
  Typography,
  Button,
  Chip,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PublishIcon from "@mui/icons-material/Publish";
import UnpublishedIcon from "@mui/icons-material/Unpublished";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

import { useNavigate } from "react-router-dom";

import type { Post } from "../../../types/cms.types";

interface Props {
  post: Post;

  showEdit?: boolean;

  showPublish?: boolean;

  showDelete?: boolean;

  showUnpublish?: boolean;

  onDelete?: (postId: string) => void;

  onPublish?: (postId: string) => void;

  onUnpublish?: (postId: string) => void;
}

export default function PostCard({
  post,
  showEdit = false,
  showPublish = false,
  showDelete = false,
  showUnpublish = false,
  onDelete,
  onPublish,
  onUnpublish,
}: Props) {
  const navigate = useNavigate();

  return (
    <Card>
      <CardContent>
        <Stack spacing={2}>
          <Typography variant="h6">{post.title}</Typography>

          {post.is_deleted ? (
            <Chip
              color="warning"
              icon={<WarningAmberIcon />}
              label="Removed By Moderator"
            />
          ) : (
            <Chip
              color={post.status === "published" ? "success" : "default"}
              label={post.status === "published" ? "Published" : "Draft"}
            />
          )}

          <Typography variant="body2" color="text.secondary">
            Updated: {new Date(post.updated_at).toLocaleString()}
          </Typography>

          <Stack direction="row" spacing={1} flexWrap="wrap">
            {showEdit && !post.is_deleted && (
              <Button
                variant="outlined"
                startIcon={<EditIcon />}
                onClick={() => navigate(`/app/workspace/editor/${post.id}`)}
              >
                Continue Editing
              </Button>
            )}

            {showPublish && !post.is_deleted && (
              <Button
                variant="contained"
                startIcon={<PublishIcon />}
                onClick={() => onPublish?.(post.id)}
              >
                Publish
              </Button>
            )}

            {showUnpublish && !post.is_deleted && (
              <Button
                variant="outlined"
                startIcon={<UnpublishedIcon />}
                onClick={() => onUnpublish?.(post.id)}
              >
                Move To Draft
              </Button>
            )}

            {showDelete && (
              <Button
                color="error"
                variant="outlined"
                startIcon={<DeleteIcon />}
                onClick={() => onDelete?.(post.id)}
              >
                Delete
              </Button>
            )}
          </Stack>

          {post.is_deleted && (
            <Typography color="warning.main" variant="body2">
              This post was removed by a moderator and is no longer visible on
              the platform.
            </Typography>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
