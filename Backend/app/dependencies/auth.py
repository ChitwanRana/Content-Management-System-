from fastapi import Request, HTTPException, status, Depends
from sqlalchemy.orm import Session
from app.db.debs import get_db  
from app.models.auth import UserRole 
from datetime import datetime
from zoneinfo import ZoneInfo  

def get_current_user(request: Request):
    user = getattr(request.state, "user", None)

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated or token expired"
        )

    if getattr(user, "is_suspended", False):
        local_tz = ZoneInfo("Asia/Calcutta")
        current_time = datetime.now(local_tz)

        suspended_until = user.suspended_until
        if suspended_until and suspended_until.tzinfo is None:
            suspended_until = suspended_until.replace(tzinfo=local_tz)

        if suspended_until and current_time > suspended_until:
            user.is_suspended = False
            user.suspended_until = None
            user.suspension_reason = None
        else:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Your account is temporarily suspended. Please contact support."
            )

    return user


def admin_only(user = Depends(get_current_user)):
    if user.role != UserRole.ADMIN:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin only access!"
        )
    return user

def author_only(user = Depends(get_current_user)):
    if user.role != UserRole.AUTHOR:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Author only access!"
        )
    return user

def require_role(*roles):
    def checker(user = Depends(get_current_user)):
        if user.role not in roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access forbidden"
            )
        return user
    return checker

# Note: Operational factory function for your routes
def get_auth_service(db: Session = Depends(get_db)):
    """Instantiates and returns the AuthService tied to the current DB request lifespan."""
    from app.repository.auth_repo import AuthRepository
    from app.services.auth_service import AuthService
    
    return AuthService(repo=AuthRepository(db))