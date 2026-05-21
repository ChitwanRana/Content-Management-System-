from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import UUID
from datetime import datetime, timedelta

from app.db.debs import get_db
from app.dependencies.auth import admin_only
from app.models.auth import User
from app.models.cms import Post
from app.models.interaction import Comment  
from fastapi.security import HTTPBearer

router = APIRouter(prefix="/admin", tags=["Admin"],dependencies=[Depends(HTTPBearer())])

@router.get("/authors")
def get_all_authors(
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    return db.query(User).filter(User.role == "author").all()


@router.post("/users/{user_id}/block")
def block_user(
    user_id: UUID,
    reason: str,
    hours: int = 24,
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(404, "User not found")

    user.is_blocked = True
    user.block_reason = reason
    user.blocked_until = datetime.utcnow() + timedelta(hours=hours)

    db.commit()

    return {
        "message": f"User blocked for {hours} hours",
        "reason": reason
    }


@router.delete("/users/{user_id}")
def delete_user(
    user_id: UUID,
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(404, "User not found")

    db.delete(user)
    db.commit()

    return {"message": "User deleted successfully"}


@router.get("/posts")
def get_all_posts(
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    return db.query(Post).all()


@router.patch("/posts/{post_id}/soft-delete")
def soft_delete_post(
    post_id: UUID,
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    post = db.query(Post).filter(Post.id == post_id).first()

    if not post:
        raise HTTPException(404, "Post not found")

    post.is_deleted = True
    db.commit()

    return {"message": "Post soft deleted. User can appeal."}

@router.delete("/posts/{post_id}/hard-delete")
def hard_delete_post(
    post_id: UUID,
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    post = db.query(Post).filter(Post.id == post_id).first()

    if not post:
        raise HTTPException(404, "Post not found")

    db.delete(post)
    db.commit()

    return {"message": "Post permanently deleted"}

@router.delete("/comments/{comment_id}")
def delete_comment(
    comment_id: UUID,
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    comment = db.query(Comment).filter(Comment.id == comment_id).first()

    if not comment:
        raise HTTPException(404, "Comment not found")

    db.delete(comment)
    db.commit()

    return {"message": "Comment deleted. Warning should be sent to user."}

