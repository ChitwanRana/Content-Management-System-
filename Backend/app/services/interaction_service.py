from typing import Any
from uuid import UUID
from sqlalchemy.orm import Session
from app.repository.interaction_repo import InteractionRepo
from app.models.cms import Post
from app.models.interaction import Comment  
from app.schemas.interaction import CommentCreate, LikeResponse
from app.models.auth import UserRole

class InteractionService:
    def __init__(self):
        self.repo = InteractionRepo()

    def _verify_post_exists(self, db: Session, post_id: UUID) -> None:
        post = db.query(Post).filter(Post.id == post_id, Post.is_deleted == False).first()
        if not post:
            raise ValueError("Target post does not exist or has been deleted")
        if post.status != "published":
            raise ValueError("Interaction forbidden: Content asset is still saved as a draft.")
    
    async def add_comment(self, db: Session, post_id: UUID, user_id: UUID, data: CommentCreate) -> dict:
        self._verify_post_exists(db, post_id)
        
        # 1. Create the comment record using the repository
        comment = self.repo.create_comment(db, post_id, user_id, data.content)
        
        # 2. Fetch the newly written comment from DB along with relationships loaded
        fresh_comment = (
            db.query(Comment)
            .filter(Comment.id == comment.id)
            .first()
        )
        
        profile = None
        if fresh_comment and fresh_comment.user and hasattr(fresh_comment.user, 'profile'):
            profile = fresh_comment.user.profile
            
        return self._format_comment_response(fresh_comment, fresh_comment.user, profile)

    async def remove_comment(self, db: Session, comment_id: UUID, current_user: Any) -> None:
        comment = self.repo.get_comment_by_id(db, comment_id)
        if not comment:
            raise ValueError("Comment not found")
        if comment.user_id != current_user.id and current_user.role!=UserRole.ADMIN:
            raise PermissionError("Unauthorized modification attempt")
        self.repo.delete_comment(db, comment)

    async def get_post_comments(self, db: Session, post_id: UUID, skip: int, limit: int) -> list[dict]:
        self._verify_post_exists(db, post_id)
        comments = self.repo.list_comments_by_post(db, post_id, skip, limit)
        
        formatted_list = []
        for c in comments:
            profile = c.user.profile if c.user and hasattr(c.user, 'profile') else None
            formatted_list.append(self._format_comment_response(c, c.user, profile))
        return formatted_list

    async def toggle_like(self, db: Session, post_id: UUID, user_id: UUID) -> LikeResponse:
        self._verify_post_exists(db, post_id)
        existing_like = self.repo.get_like(db, post_id, user_id)
        
        if existing_like:
            self.repo.remove_like(db, existing_like)
            is_liked = False
        else:
            self.repo.add_like(db, post_id, user_id)
            is_liked = True

        total_likes = self.repo.count_post_likes(db, post_id)
        return LikeResponse(post_id=post_id, total_likes=total_likes, is_liked_by_me=is_liked)

    def _format_comment_response(self, comment, user, profile) -> dict:
        user_detail = None
        if user and profile:
            user_detail = {
                "id": str(user.id),
                "name": profile.name,
                "avatar_url": profile.avatar_url
            }
        return {
            "id": comment.id,
            "content": comment.content,
            "post_id": comment.post_id,
            "user_id": comment.user_id,
            "user_detail": user_detail,
            "created_at": comment.created_at
        }
