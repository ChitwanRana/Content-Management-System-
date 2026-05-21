from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import UUID

from app.db.debs import get_db
from app.dependencies.auth import get_current_user
from app.models.interaction import Comment
from app.models.cms import Post
from fastapi.security import HTTPBearer

router = APIRouter(
    prefix="/comments",
    tags=["Comments"],
    dependencies=[Depends(HTTPBearer())]
)


@router.delete("/{comment_id}")
def delete_comment(
    comment_id: UUID,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    #  Fetch comment
    comment = db.query(Comment).filter(Comment.id == comment_id).first()

    if not comment:
        raise HTTPException(status_code=404, detail="Comment not found")

    #  Fetch post of that comment
    post = db.query(Post).filter(Post.id == comment.post_id).first()

    if not post:
        raise HTTPException(status_code=404, detail="Post not found")

    #   PERMISSION CHECK (IMPORTANT)
    if post.author_id != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="Not allowed to delete this comment"
        )

    #  delete comment
    db.delete(comment)
    db.commit()

    return {"message": "Comment deleted successfully"}
