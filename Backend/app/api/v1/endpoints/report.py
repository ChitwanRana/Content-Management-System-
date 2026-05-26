from fastapi import APIRouter, Depends, status, Form  # Added Form dependency
from sqlalchemy.orm import Session
from uuid import UUID
from app.db.debs import get_db 
from app.dependencies.auth import get_current_user
from app.schemas.report import ReportCreate, ReportResponse, TargetTypeEnum
from app.models.enums import ViolationTypeEnum  # Ensure this matches your enum path
from app.repository.report_repo import ReportRepository
from app.services.report_service import ReportService
from app.models.auth import User
from fastapi.security import HTTPBearer

router = APIRouter(prefix="/report", tags=["Report"], dependencies=[Depends(HTTPBearer())])

@router.post("/", response_model=ReportResponse, status_code=status.HTTP_201_CREATED)
async def create_report(
    target_type: TargetTypeEnum = Form(..., description="Select the type of content being reported"),
    target_id: UUID = Form(..., description="Paste the UUID of the post or comment here"),
    reported_user_id: UUID = Form(..., description="Paste the UUID of the content author here"),
    violation_type: ViolationTypeEnum = Form(..., description="Select the rule violation category"),
    details: str | None = Form(None, max_length=500, description="Optional description of the issue"),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Submit a moderation violation report against a Post, Comment, or User.
    Rate limited to 5 submissions every 5 minutes.
    
    Swagger will display native form fields and dropdown boxes instead of a JSON editor!
    """
    repo = ReportRepository(db)
    service = ReportService(repo)
    
    report_in = ReportCreate(
        target_type=target_type,
        target_id=target_id,
        reported_user_id=reported_user_id,
        violation_type=violation_type,
        details=details
    )
    
    return await service.file_new_report(current_user_id=current_user.id, report_data=report_in)
