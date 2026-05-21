from fastapi import Request, HTTPException, status, Depends
from app.models.auth import UserRole # Import your Enum
from datetime import datetime

def get_current_user(request: Request):
    user = getattr(request.state, "user", None)

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated or token expired"
        )

    # ✅ ADD THIS BLOCK CHECK
    if getattr(user, "is_blocked", False):
        if user.blocked_until and datetime.utcnow() > user.blocked_until:
            # auto-unblock
            user.is_blocked = False
            user.blocked_until = None
        else:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="User is temporarily blocked"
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
