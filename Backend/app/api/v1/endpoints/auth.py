from fastapi import APIRouter, Depends, BackgroundTasks, Request, HTTPException
from sqlalchemy.orm import Session
from app.db.debs import get_db
from app.schemas.auth import AuthRegister, AuthLogin, VerifyOTP, Token
from app.repository.auth_repo import AuthRepository
from app.services.auth_service import AuthService
from app.core.security import decode_refresh_token, create_access_token
from app.utils.redis_client import redis_manager
from app.schemas.auth import ForgotPasswordRequest, ResetPasswordRequest, ResendOTPRequest
from app.core.config import settings

router = APIRouter(prefix="/auth", tags=["Authentication"])

# Dependency Injection for the Service
def get_auth_service(db: Session = Depends(get_db)):
    repo = AuthRepository(db)
    return AuthService(repo)

@router.post("/register", status_code=201)
async def register(
    data: AuthRegister, 
    bg_tasks: BackgroundTasks,
    service: AuthService = Depends(get_auth_service)
):
    return await service.register_user(data, bg_tasks)

@router.post("/verify-otp")
async def verify_otp(
    data: VerifyOTP, 
    service: AuthService = Depends(get_auth_service)
):
    return await service.verify_otp(data)

@router.post("/resend-otp")
async def resend_otp(
    data: ResendOTPRequest,
    bg_tasks: BackgroundTasks,
    service: AuthService = Depends(get_auth_service)
):
    return await service.resend_otp(data.email, bg_tasks)

@router.post("/login")
async def login(
    data: AuthLogin, 
    service: AuthService = Depends(get_auth_service)
):
    return await service.login_user(data)

@router.post("/google")
async def google_auth(
    token_str: str, 
    service: AuthService = Depends(get_auth_service)
):
    """Google Token exchange for internal JWT."""
    return await service.google_auth_callback(token_str)

@router.get("/config/public")
async def get_public_config():
    """
    Exposes non-sensitive public parameters (like Google Client ID) 
    to eliminate the need for redundant frontend .env configurations.
    """
    return {
        "success": True,
        "google_client_id": settings.GOOGLE_CLIENT_ID
    }

@router.post("/refresh")
async def refresh_token(refresh_token: str):
    """Rotates access token using a valid refresh token."""
    payload = decode_refresh_token(refresh_token)
    
    new_access_token = create_access_token(
        {"sub": payload["sub"], "role": payload["role"]}
    )
    
    return {
        "success": True,
        "access_token": new_access_token
    }

@router.post("/logout")
async def logout(request: Request):
    """
    Optional: Implement JWT Blocklisting in Redis.
    Extracts token from header and stores it in Redis until expiry.
    """
    auth_header = request.headers.get("Authorization")
    if auth_header and auth_header.startswith("Bearer "):
        token = auth_header.split(" ")[1]
    
    return {"success": True, "message": "Logged out successfully"}

@router.post("/forgot-password")
async def forgot_password(
    data: ForgotPasswordRequest,
    db: Session = Depends(get_db),
    service: AuthService = Depends(get_auth_service),
):
    return service.send_forgot_password_otp(db, data.email)

@router.post("/reset-password")
async def reset_password(
    data: ResetPasswordRequest,
    db: Session = Depends(get_db),
    service: AuthService = Depends(get_auth_service),
):
    return service.reset_password_with_otp(
        db,
        data.email,
        data.otp,
        data.new_password
    )
