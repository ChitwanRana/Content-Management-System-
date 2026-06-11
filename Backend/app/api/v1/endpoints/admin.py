from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from uuid import UUID
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
from typing import List
from pydantic import BaseModel

from app.db.debs import get_db
from app.dependencies.auth import admin_only, get_auth_service
from app.models.auth import User
from app.models.cms import Post
from app.models.interaction import Comment  
from app.models.report import Report, ReportStatusEnum, ViolationTypeEnum
from app.models.audit_log import AdminAuditLog
from fastapi.security import HTTPBearer

from app.services.cms_service import CMSService
from app.services.auth_service import AuthService
from app.services.interaction_service import InteractionService
from app.services.audit_log import AuditLogService 
from app.schemas.audit_log import AuditLogResponse
from app.utils.websocket_manager import notification_manager
from app.dependencies.auth import get_current_user
from app.models.auth import UserRole

router = APIRouter(prefix="/admin", tags=["Admin"], dependencies=[Depends(HTTPBearer())])

# Initialize services
cms_service = CMSService()
interaction_service = InteractionService()
audit_log_service = AuditLogService() 

# Quick validation schemas
class ReportActionPayload(BaseModel):
    reason: str
    report_id: UUID | None = None

# --- Core User & Content Analytics ---

@router.get("/authors")
def get_all_authors(
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    authors = db.query(User).filter(User.role == "author").all()

    return [
        {
            "id": str(user.id),
            "name": user.profile.name if user.profile else None,
            "email": user.email,
            "role": user.role
        }
        for user in authors
    ]


@router.get("/posts")
def get_all_posts(
    status: str | None = None,
    is_deleted: bool | None = None,
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    """Fetch all posts with optional filters."""
    query = db.query(Post)
    
    if status:
        query = query.filter(Post.status == status)
    if is_deleted is not None:
        query = query.filter(Post.is_deleted == is_deleted)
    
    posts = query.order_by(Post.created_at.desc()).all()
    
    return [
        {
            "id": str(post.id),
            "title": post.title,
            "content": post.content,
            "status": post.status,
            "author_id": str(post.author_id),
            "author": {
                "id": str(post.author.id),
                "email": post.author.email,
                "profile": {"name": post.author.profile.name} if post.author.profile else None
            } if post.author else None,
            "template_id": str(post.template_id),
            "categories": [{"id": str(cat.id), "name": cat.name} for cat in post.categories],
            "tags": [{"id": str(tag.id), "name": tag.name} for tag in post.tags],
            "published_at": post.published_at.isoformat() if post.published_at else None,
            "created_at": post.created_at.isoformat(),
            "updated_at": post.updated_at.isoformat(),
            "is_deleted": post.is_deleted,
        }
        for post in posts
    ]

# @router.get("/drafts")
# async def list_draft_posts(
#     skip: int = 0,
#     limit: int = 10,
#     db: Session = Depends(get_db),
#     user = Depends(get_current_user)
# ):
#     # ✅ admin check
#     if user.role != UserRole.ADMIN:
#         raise HTTPException(status_code=403, detail="Admin only access")

#     posts = db.query(Post)\
#         .filter(Post.status == "draft")\
#         .offset(skip)\
#         .limit(limit)\
#         .all()

#     return {
#         "success": True,
#         "data": posts,
#         "message": "Draft posts fetched (admin only)"
#     }

# --- Compliance Trail Audit Logs ---

@router.get("/audit-logs", response_model=List[AuditLogResponse])
def get_admin_audit_logs(
    action_filter: str | None = None,
    violation_filter: str | None = None,
    limit: int = 100,
    skip: int = 0,
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    """Fetch system-wide administrative audit logs for compliance oversight."""
    query = db.query(AdminAuditLog)
    if action_filter:
        query = query.filter(AdminAuditLog.action == action_filter)
    if violation_filter:
        query = query.filter(AdminAuditLog.violation_type == violation_filter)
        
    logs = query.order_by(AdminAuditLog.created_at.desc()).offset(skip).limit(limit).all()
    return [AuditLogResponse.model_validate(log) for log in logs]

# --- User Reports Management ---

@router.get("/reports")
def get_all_reports(
    status: ReportStatusEnum | None = None,
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    """Fetch user-submitted violation reports, optionally filterable by status."""
    query = db.query(Report)
    if status:
        query = query.filter(Report.status == status)
    return query.order_by(Report.created_at.desc()).all()

@router.put("/reports/{report_id}/dismiss")
def dismiss_report(
    report_id: UUID,
    payload: ReportActionPayload,
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    """Dismisses a report when no violation is found."""
    report = db.query(Report).filter(Report.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report item not found")
    if report.status != ReportStatusEnum.PENDING:
        raise HTTPException(status_code=400, detail=f"Cannot dismiss a report that is already {report.status.value}")

    report.status = ReportStatusEnum.DISMISSED
    
    audit_log_service.log_admin_event(
        db=db,
        admin_id=admin.id,
        action="REPORT_DISMISSED",
        violation_type="NONE", 
        target_type="Report",
        target_id=report_id,
        target_author_id=report.reporter_id,
        meta_data={
            "dismissal_reason": payload.reason,
            "original_target_type": report.target_type,
            "original_target_id": str(report.target_id)
        }
    )
    db.commit()
    return {"message": "Report has been successfully dismissed."}

@router.put("/reports/{report_id}/resolve")
def resolve_report_manually(
    report_id: UUID,
    payload: ReportActionPayload,
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    """Mark a report as RESOLVED directly without deleting targeted assets."""
    report = db.query(Report).filter(Report.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report item not found")
    if report.status != ReportStatusEnum.PENDING:
        raise HTTPException(status_code=400, detail="Report item is already processed")

    report.status = ReportStatusEnum.RESOLVED

    audit_log_service.log_admin_event(
        db=db,
        admin_id=admin.id,
        action="REPORT_RESOLVED_MANUALLY",
        violation_type=report.violation_type.value, 
        target_type=report.target_type,
        target_id=report.target_id,
        target_author_id=report.reported_user_id,
        meta_data={"resolution_notes": payload.reason, "via_report_id": str(report_id)}
    )
    db.commit()
    return {"message": "Report status marked as resolved manually."}

# --- Destructive Moderation Controls ---

@router.patch("/posts/{post_id}/soft-delete")
async def soft_delete_post(
    post_id: UUID,
    reason: str, 
    violation_type: ViolationTypeEnum = ViolationTypeEnum.OTHER,
    report_id: UUID | None = None,
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    try:
        post = db.query(Post).filter(Post.id == post_id).first()
        if not post:
            raise HTTPException(404, "Post not found")
        
        author_id = post.author_id
        post_title = post.title
        saved_violation_tag = reason if violation_type == ViolationTypeEnum.OTHER else violation_type.value

        if report_id:
            report = db.query(Report).filter(Report.id == report_id).first()
            if report and report.status == ReportStatusEnum.PENDING:
                report.status = ReportStatusEnum.RESOLVED

        await cms_service.soft_delete_post(db, post_id, admin)

        audit_log_service.log_admin_event(
            db=db,
            admin_id=admin.id,
            action="POST_SOFT_DELETED",
            violation_type=saved_violation_tag, 
            target_type="Post",
            target_id=post_id,
            target_author_id=author_id,
            meta_data={"post_title": post_title, "reason_text": reason, "mode": "soft_delete", "linked_report_id": str(report_id) if report_id else None}
        )
        return {"message": "Post soft deleted. Author has been notified via alert dashboard."}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.delete("/posts/{post_id}/hard-delete")
def hard_delete_post(
    post_id: UUID,
    reason: str, 
    violation_type: ViolationTypeEnum = ViolationTypeEnum.OTHER,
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
    violation_type: ViolationTypeEnum = ViolationTypeEnum.OTHER,
    report_id: UUID | None = None,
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

        if report_id:
            report = db.query(Report).filter(Report.id == report_id).first()
            if report and report.status == ReportStatusEnum.PENDING:
                report.status = ReportStatusEnum.RESOLVED

        await interaction_service.remove_comment(db, comment_id, admin)

        audit_log_service.log_admin_event(
            db=db,
            admin_id=admin.id,
            action="COMMENT_DELETED",
            violation_type=saved_violation_tag, 
            target_type="Comment",
            target_id=comment_id,
            target_author_id=comment_author_id,
            meta_data={"comment_snippet": comment_body[:100], "reason_text": reason, "linked_report_id": str(report_id) if report_id else None}
        )
        return {"message": "Comment deleted successfully. Compliance alert dispatched to author."}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/users/{user_id}/suspend", status_code=status.HTTP_200_OK)
async def suspend_user(
    user_id: UUID,
    reason: str, 
    violation_type: ViolationTypeEnum = ViolationTypeEnum.OTHER,
    hours: int = 24,
    db: Session = Depends(get_db),
    admin = Depends(admin_only),
    auth_service: AuthService = Depends(get_auth_service)
):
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
            meta_data={"text_reason": reason, "suspended_duration_hours": hours}
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.delete("/users/{user_id}")
def delete_user(
    user_id: UUID,
    reason: str,
    violation_type: ViolationTypeEnum = ViolationTypeEnum.OTHER,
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

@router.patch("/posts/{post_id}/restore")
async def restore_post(
    post_id: UUID,
    db: Session = Depends(get_db),
    admin = Depends(admin_only)
):
    """Restore a soft-deleted post."""
    post = db.query(Post).filter(Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    if not post.is_deleted:
        raise HTTPException(status_code=400, detail="Post is not deleted")
    
    post.is_deleted = False
    db.commit()
    
    audit_log_service.log_admin_event(
        db=db,
        admin_id=admin.id,
        action="POST_RESTORED",
        violation_type="NONE",
        target_type="Post",
        target_id=post_id,
        target_author_id=post.author_id,
        meta_data={"post_title": post.title}
    )
    
    return {"message": "Post restored successfully"}

