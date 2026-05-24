from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from uuid import UUID
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

from app.db.debs import get_db
from app.dependencies.auth import admin_only
from app.models.auth import User
from app.models.cms import Post
from app.models.interaction import Comment  
from fastapi.security import HTTPBearer

# Import your services to handle real-time notifications and cache updates
from app.services.cms_service import CMSService
from app.services.interaction_service import InteractionService
from app.utils.websocket_manager import notification_manager

router = APIRouter(prefix="/admin", tags=["Admin"], dependencies=[Depends(HTTPBearer())])

# Initialize services
cms_service = CMSService()
interaction_service = InteractionService()

@router.get("/authors")
def get_all_authors(
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    return db.query(User).filter(User.role == "author").all()

# SUSPEND USER ACCOUNT (WITH IMMEDIATE WEBSOCKET DISCONNECT)
@router.post("/users/{user_id}/suspend", status_code=status.HTTP_200_OK)
async def suspend_user(
    user_id: UUID,
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    """Deactivates a user account and immediately drops their active WebSocket sessions."""
    try:
        result = await cms_service.suspend_user_account(
            db=db, 
            target_user_id=user_id, 
            admin_user=admin
        )
        return result
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={"success": False, "error": {"code": "USER_SUSPENSION_FAILED", "message": str(e)}}
        )

@router.post("/users/{user_id}/block")
async def block_user(
    user_id: UUID,
    reason: str,
    hours: int = 24,
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(404, "User not found")

    # Get local India time explicitly
    local_tz = ZoneInfo("Asia/Calcutta")
    
    user.is_blocked = True
    user.block_reason = reason
    user.blocked_until = datetime.now(local_tz) + timedelta(hours=hours)
    
    db.commit()

    # OPTIONAL SECURITY ENHANCEMENT: Boot them off the socket immediately so they cannot post while blocked
    await notification_manager.evict_user(str(user_id))

    return {
        "message": f"User blocked for {hours} hours and disconnected from service",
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

# UPDATED: CONNECTED TO SERVICE FOR CACHE RESET & AUTHOR NOTIFICATION
@router.patch("/posts/{post_id}/soft-delete")
async def soft_delete_post(
    post_id: UUID,
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    try:
        # Route execution through cms_service resets cache and alerts the author
        await cms_service.delete_post(db, post_id, admin)
        return {"message": "Post soft deleted. Author has been notified via alert dashboard."}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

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

# UPDATED: CONNECTED TO INTERACTION SERVICE FOR NOTIFICATIONS
@router.delete("/comments/{comment_id}")
async def delete_comment(
    comment_id: UUID,
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    try:
        # Route execution through interaction_service alerts the comment author
        await interaction_service.remove_comment(db, comment_id, admin)
        return {"message": "Comment deleted successfully. Compliance alert dispatched to author."}
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
