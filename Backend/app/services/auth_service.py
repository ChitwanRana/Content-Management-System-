import random
from datetime import datetime, timedelta, timezone
from fastapi import HTTPException, BackgroundTasks

from app.repository.auth_repo import AuthRepository
from app.utils.redis_client import redis_manager
from app.utils.email import send_otp_email
from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    create_refresh_token
)
from app.schemas.auth import AuthRegister, AuthLogin, VerifyOTP
from app.models.auth import User

from app.services.notification_service import create_and_send_notification

class AuthService:
    def __init__(self, repo: AuthRepository):
        self.repo = repo

    def generate_otp(self):
        return str(random.randint(100000, 999999))

    #  REGISTER + REDIS OTP
    async def register_user(self, data: AuthRegister, bg_tasks: BackgroundTasks):

        user_exists = self.repo.get_user_by_email(data.email)
        if user_exists:
            raise HTTPException(status_code=400, detail="Email already registered")

        #rate limit
        limit_key = f"rl:reg:{data.email}"
        if await redis_manager.is_rate_limited(limit_key, limit=50, window=3600):
            raise HTTPException(status_code=429, detail="Too many attempts. Try again later.")

        # create user
        user = self.repo.create_user(
            email=data.email,
            password_hash=hash_password(data.password),
            role=data.role,
            name=data.name
        )

        otp = self.generate_otp()
        await redis_manager.set_otp(data.email, otp)

        email_context = {
            "title": "Verify Your Account",
            "name": data.name,
            "message": "Use the following OTP to verify your account",
            "otp": otp,
            "year": datetime.now().year
        }

        bg_tasks.add_task(
            send_otp_email,
            data.email,
            "Verify your account",
            email_context
        )

        return {"success": True, "message": "OTP sent to email"}

    #  VERIFY OTP
    async def verify_otp(self, data: VerifyOTP):

        stored_otp = await redis_manager.get_otp(data.email)

        if not stored_otp or stored_otp != data.otp:
            raise HTTPException(status_code=400, detail="Invalid or expired OTP")

        user = self.repo.get_user_by_email(data.email)
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        self.repo.mark_user_verified(user.id)
        await redis_manager.delete_otp(data.email)

        user_name = user.profile.name if (hasattr(user, 'profile') and user.profile) else "User"

        # Trigger real-time WELCOME Notification
        try:
            await create_and_send_notification(
                db=self.repo.db,  
                user_id=str(user.id),
                sender_id=None,  # System generated notification
                ntype="WELCOME",
                title=f"Welcome to the platform, {user_name}!",
                message="We are glad to have you here. Start exploring or share your first post!"
            )
        except Exception as e:
            print(f"Failed to fire welcome notification: {e}")

        return {"success": True, "message": "Email verified successfully"}

    #  LOGIN
    async def login_user(self, data: AuthLogin):

        limit_key = f"rl:login:{data.email}"
        if await redis_manager.is_rate_limited(limit_key, limit=5, window=900):
            raise HTTPException(status_code=429, detail="Too many login attempts")

        user = self.repo.get_user_by_email(data.email)

        if not user or not verify_password(data.password, user.password_hash):
            raise HTTPException(status_code=401, detail="Invalid credentials")

        if not user.is_verified:
            raise HTTPException(status_code=403, detail="Email not verified")

        #  block check
        if user.is_blocked:
            if user.blocked_until and user.blocked_until > datetime.utcnow():
                raise HTTPException(
                    status_code=403,
                    detail=f"User is blocked until {user.blocked_until}"
                )
            else:
                # auto-unblock
                user.is_blocked = False
                user.blocked_until = None
                user.block_reason = None
                self.repo.db.commit()

        token_data = {
            "sub": str(user.id),
            "role": user.role.value
        }

        return {
            "success": True,
            "data": {
                "access_token": create_access_token(token_data),
                "refresh_token": create_refresh_token(token_data),
                "user": {
                    "email": user.email,
                    "role": user.role
                }
            }
        }

    #  RESEND OTP
    async def resend_otp(self, email: str, bg_tasks: BackgroundTasks):

        limit_key = f"rl:resend:{email}"
        if await redis_manager.is_rate_limited(limit_key, limit=2, window=600):
            raise HTTPException(status_code=429, detail="Wait before resending")

        otp = self.generate_otp()
        await redis_manager.set_otp(email, otp)

        email_context = {
            "title": "OTP Resent",
            "name": "User",
            "message": "Here is your new OTP",
            "otp": otp
        }

        bg_tasks.add_task(
            send_otp_email,
            email,
            "Resend OTP",
            email_context
        )

        return {"success": True, "message": "New OTP sent"}

    #  FORGOT PASSWORD
    def send_forgot_password_otp(self, db, email: str):

        user = db.query(User).filter(User.email == email).first()

        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        if not user.is_verified:
            raise HTTPException(status_code=403, detail="Email not verified")

        #  SAFE BLOCK CHECK
        if user.is_blocked:
            if user.blocked_until and user.blocked_until > datetime.utcnow():
                raise HTTPException(
                    status_code=403,
                    detail=f"User is blocked until {user.blocked_until}"
                )
            else:
                # auto-unblock
                user.is_blocked = False
                user.blocked_until = None
                user.block_reason = None
                db.commit()

        otp = self.generate_otp()

        user.otp_code = otp
        user.otp_expires_at = datetime.utcnow() + timedelta(minutes=10)

        db.commit()

        email_context = {
            "title": "Password Reset",
            "name": user.profile.name if user.profile else "User",
            "message": "Use this OTP to reset your password",
            "otp": otp
        }

        send_otp_email(
            to_email=user.email,
            subject="Password Reset OTP",
            context=email_context
        )

        return {"message": "OTP sent successfully"}

    #  RESET PASSWORD
    def reset_password_with_otp(self, db, email: str, otp: str, new_password: str):

        user = db.query(User).filter(User.email == email).first()

        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        if not user.otp_code or user.otp_code != otp:
            raise HTTPException(status_code=400, detail="Invalid OTP")

        if datetime.now(timezone.utc) > user.otp_expires_at:
            raise HTTPException(status_code=400, detail="OTP expired")

        user.password_hash = hash_password(new_password)

        # clear OTP
        user.otp_code = None
        user.otp_expires_at = None

        db.commit()

        return {"message": "Password reset successful"}
