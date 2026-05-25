from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from uuid import UUID
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

from app.db.debs import get_db
from app.dependencies.auth import admin_only, get_auth_service
from app.models.auth import User
from app.models.cms import Post
from app.models.interaction import Comment  
from fastapi.security import HTTPBearer

from app.services.cms_service import CMSService
from app.services.auth_service import AuthService
from app.services.interaction_service import InteractionService
from app.services.audit_log import AuditLogService 
from app.schemas.compliance import ViolationTypeEnum 
from app.utils.websocket_manager import notification_manager

router = APIRouter(prefix="/admin", tags=["Admin"], dependencies=[Depends(HTTPBearer())])

# Initialize services
cms_service = CMSService()
interaction_service = InteractionService()
audit_log_service = AuditLogService() 

@router.get("/authors")
def get_all_authors(
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    return db.query(User).filter(User.role == "author").all()

@router.get("/posts")
def get_all_posts(
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    return db.query(Post).all()


@router.patch("/posts/{post_id}/soft-delete")
async def soft_delete_post(
    post_id: UUID,
    reason: str, 
    violation_type: ViolationTypeEnum = ViolationTypeEnum.OTHER, # FIXED: Neutral default selection
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    try:
        post = db.query(Post).filter(Post.id == post_id).first()
        if not post:
            raise HTTPException(404, "Post not found")
        
        author_id = post.author_id
        post_title = post.title

        # Extracts the raw string data dynamically via .value or falls back to custom reason
        saved_violation_tag = reason if violation_type == ViolationTypeEnum.OTHER else violation_type.value

        await cms_service.delete_post(db, post_id, admin)

        audit_log_service.log_admin_event(
            db=db,
            admin_id=admin.id,
            action="POST_SOFT_DELETED",
            violation_type=saved_violation_tag, 
            target_type="Post",
            target_id=post_id,
            target_author_id=author_id,
            meta_data={"post_title": post_title, "reason_text": reason, "mode": "soft_delete"}
        )

        return {"message": "Post soft deleted. Author has been notified via alert dashboard."}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.delete("/posts/{post_id}/hard-delete")
def hard_delete_post(
    post_id: UUID,
    reason: str, 
    violation_type: ViolationTypeEnum = ViolationTypeEnum.OTHER, # ADDED: Open-ended compliance tracking
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    post = db.query(Post).filter(Post.id == post_id).first()
    if not post:
        raise HTTPException(404, "Post not found")

    author_id = post.author_id
    post_title = post.title

    saved_violation_tag = reason if violation_type == ViolationTypeEnum.OTHER else violation_type.value

    db.delete(post)
    db.commit()

    audit_log_service.log_admin_event(
        db=db,
        admin_id=admin.id,
        action="POST_HARD_DELETED",
        violation_type=saved_violation_tag, 
        target_type="Post",
        target_id=post_id,
        target_author_id=author_id,
        meta_data={"post_title": post_title, "reason_text": reason, "mode": "hard_delete"}
    )

    return {"message": "Post permanently deleted"}


@router.delete("/comments/{comment_id}")
async def delete_comment(
    comment_id: UUID,
    reason: str, 
    violation_type: ViolationTypeEnum = ViolationTypeEnum.OTHER, # FIXED: Neutral default selection
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    try:
        comment = db.query(Comment).filter(Comment.id == comment_id).first()
        if not comment:
            raise HTTPException(status_code=404, detail="Comment not found")
        
        comment_author_id = comment.user_id
        comment_body = comment.content

        saved_violation_tag = reason if violation_type == ViolationTypeEnum.OTHER else violation_type.value

        await interaction_service.remove_comment(db, comment_id, admin)

        audit_log_service.log_admin_event(
            db=db,
            admin_id=admin.id,
            action="COMMENT_DELETED",
            violation_type=saved_violation_tag, 
            target_type="Comment",
            target_id=comment_id,
            target_author_id=comment_author_id,
            meta_data={"comment_snippet": comment_body[:100], "reason_text": reason}
        )

        return {"message": "Comment deleted successfully. Compliance alert dispatched to author."}
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/users/{user_id}/suspend", status_code=status.HTTP_200_OK)
async def suspend_user(
    user_id: UUID,
    reason: str, 
    violation_type: ViolationTypeEnum = ViolationTypeEnum.OTHER, # FIXED: Neutral default selection
    hours: int = 24,
    db: Session = Depends(get_db),
    admin = Depends(admin_only),
    auth_service: AuthService = Depends(get_auth_service)
):
    """Suspends a user account dynamically and drops active WebSocket sessions instantly."""
    try:
        result = await auth_service.suspend_user_account(
            db=db,
            target_user_id=user_id,
            reason=reason,
            hours=hours,
            admin_user=admin
        )

        saved_violation_tag = reason if violation_type == ViolationTypeEnum.OTHER else violation_type.value

        audit_log_service.log_admin_event(
            db=db,
            admin_id=admin.id,
            action="USER_SUSPENDED",
            violation_type=saved_violation_tag, 
            target_type="User",
            target_id=user_id,
            target_author_id=user_id,
            meta_data={
                "text_reason": reason, 
                "suspended_duration_hours": hours
            }
        )
        return result
    except ValueError as val_err:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"success": False, "error": {"code": "USER_NOT_FOUND", "message": str(val_err)}}
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={"success": False, "error": {"code": "USER_SUSPENSION_FAILED", "message": str(e)}}
        )

@router.delete("/users/{user_id}")
def delete_user(
    user_id: UUID,
    reason: str, 
    violation_type: ViolationTypeEnum = ViolationTypeEnum.OTHER, # ADDED: Open-ended compliance tracking
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(404, "User not found")

    saved_violation_tag = reason if violation_type == ViolationTypeEnum.OTHER else violation_type.value

    db.delete(user)
    db.commit()

    audit_log_service.log_admin_event(
        db=db,
        admin_id=admin.id,
        action="USER_HARD_DELETED",
        violation_type=saved_violation_tag, 
        target_type="User",
        target_id=user_id,
        target_author_id=user_id,
        meta_data={"deleted_user_email": user.email, "reason_text": reason}
    )

    return {"message": "User deleted successfully"}
