import random
from datetime import datetime, timedelta
from fastapi import HTTPException, BackgroundTasks
from uuid import UUID
from typing import Any
from sqlalchemy.orm import Session

from app.repository.auth_repo import AuthRepository
from app.utils.redis_client import redis_client
from app.utils.email import send_otp_email
from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    create_refresh_token
)
from app.schemas.auth import AuthRegister, AuthLogin, VerifyOTP
from app.models.auth import User
from app.utils.websocket_manager import notification_manager
from app.services.notification_service import create_and_send_notification
from app.utils.google_auth import verify_google_token
from app.models.auth import UserRole


class AuthService:
    def __init__(self, repo: AuthRepository):
        self.repo = repo

    #  OTP generator
    def generate_otp(self):
        return str(random.randint(100000, 999999))

    #  REGISTER
    async def register_user(self, data: AuthRegister, bg_tasks: BackgroundTasks):
        email = data.email.lower()

        if self.repo.get_user_by_email(email):
            raise HTTPException(status_code=400, detail="Email already registered")

        limit_key = f"rl:reg:{email}"
        if await redis_client.is_rate_limited(limit_key, limit=50, window=3600):
            raise HTTPException(status_code=429, detail="Too many attempts")

        user = self.repo.create_user(
            email=email,
            password_hash=hash_password(data.password),
            role=data.role,
            name=data.name
        )

        otp = self.generate_otp()
        await redis_client.set_otp(email, otp, ttl=300)

        bg_tasks.add_task(
            send_otp_email,
            email,
            "Verify your account",
            {
                "title": "Verify Your Account",
                "name": data.name,
                "message": "Use the following OTP",
                "otp": otp
            }
        )

        return {"success": True, "message": "OTP sent"}

    #  VERIFY OTP
    async def verify_otp(self, data: VerifyOTP):
        email = data.email.lower()

        stored_otp = await redis_client.get_otp(email)
        if not stored_otp or stored_otp != data.otp:
            raise HTTPException(status_code=400, detail="Invalid OTP")

        user = self.repo.get_user_by_email(email)
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        self.repo.mark_user_verified(user.id)
        await redis_client.delete_otp(email)

        try:
            await create_and_send_notification(
                db=self.repo.db,
                user_id=str(user.id),
                sender_id=None,
                ntype="WELCOME",
                title="Welcome!",
                message="Start exploring 🚀"
            )
        except Exception:
            pass

        return {"success": True, "message": "Verified"}

    #  LOGIN (CORE AUTH)
    async def login_user(self, data: AuthLogin):
        email = data.email.lower()

        #  rate limit
        limit_key = f"rl:login:{email}"
        if await redis_client.is_rate_limited(limit_key, limit=50, window=3600):
            raise HTTPException(status_code=429, detail="Too many attempts")

        user = self.repo.get_user_by_email(email)

        if not user or not verify_password(data.password, user.password_hash):
            raise HTTPException(status_code=401, detail="Invalid credentials")

        if not user.is_verified:
            raise HTTPException(status_code=403, detail="Email not verified")

        #  Suspend check
        if user.is_suspended:
            if user.suspended_until and user.suspended_until > datetime.utcnow():
                raise HTTPException(status_code=403, detail="Account suspended")
            else:
                user.is_suspended = False
                user.suspended_until = None
                user.suspension_reason = None
                self.repo.db.commit()

        token_data = {
            "sub": str(user.id),
            "role": user.role.value
        }

        access_token = create_access_token(token_data)
        refresh_token = create_refresh_token({
        "sub": str(user.id),
        "role": user.role.value
        })

        # Store refresh token in Redis
        await redis_client.set_refresh_token(
            str(user.id),
            refresh_token,
            60 * 60 * 24 * 7
        )

        return {
            "success": True,
            "access_token": access_token,
            "refresh_token": refresh_token  # ⚠️ endpoint will move this to cookie
        }

    #  GOOGLE AUTH
    async def google_auth_callback(self, token_str: str):
        id_info = verify_google_token(token_str)
        if not id_info:
            raise HTTPException(status_code=401, detail="Invalid Google token")

        email = id_info.get("email")
        name = id_info.get("name") or "Google User"

        if not email:
            raise HTTPException(status_code=400, detail="Email not provided")

        email = email.lower()

        user = self.repo.get_user_by_email(email)

        if not user:
            user = self.repo.create_user(
                email=email,
                password_hash=None,
                role=UserRole.AUTHOR,
                name=name
            )
            self.repo.mark_user_verified(user.id)

        #  Suspend check
        if user.is_suspended:
            if user.suspended_until and user.suspended_until > datetime.utcnow():
                raise HTTPException(status_code=403, detail="Account suspended")
            else:
                user.is_suspended = False
                user.suspended_until = None
                user.suspension_reason = None
                self.repo.db.commit()

        token_data = {
            "sub": str(user.id),
            "role": user.role.value
        }

        access_token = create_access_token(token_data)
        refresh_token = create_refresh_token({
        "sub": str(user.id),
        "role": user.role.value
        })
        await redis_client.set_refresh_token(
            str(user.id),
            refresh_token,
            60 * 60 * 24 * 7
        )

        return {
            "success": True,
            "access_token": access_token,
            "refresh_token": refresh_token,
            "user": {
                "id": str(user.id),
                "email": user.email,
                "role": user.role.value,
                "profile": {
                    "name": name,
                    "avatar_url": id_info.get("picture")
                }
            }
        }

    #  RESEND OTP
    async def resend_otp(self, email: str, bg_tasks: BackgroundTasks):
        email = email.lower()

        limit_key = f"rl:resend:{email}"
        if await redis_client.is_rate_limited(limit_key, limit=2, window=600):
            raise HTTPException(status_code=429, detail="Wait before resending")

        otp = self.generate_otp()
        await redis_client.set_otp(email, otp, ttl=300)

        bg_tasks.add_task(
            send_otp_email,
            email,
            "Resend OTP",
            {
                "title": "OTP Resent",
                "message": "Here is your new OTP",
                "otp": otp
            }
        )

        return {"success": True, "message": "New OTP sent"}

    #  FORGOT PASSWORD (REDIS ONLY)
    async def send_forgot_password_otp(self, db: Session, email: str):
        email = email.lower()

        user = db.query(User).filter(User.email == email).first()
        if not user:
            raise HTTPException(404, "User not found")

        otp = self.generate_otp()
        await redis_client.set_otp(email, otp, ttl=600)

        send_otp_email(
            to_email=email,
            subject="Reset OTP",
            context={"otp": otp}
        )

        return {"message": "OTP sent"}

    #  RESET PASSWORD (REDIS BASED)
    async def reset_password_with_otp(self, db: Session, email: str, otp: str, new_password: str):
        email = email.lower()

        stored_otp = await redis_client.get_otp(email)

        if not stored_otp or stored_otp != otp:
            raise HTTPException(400, "Invalid OTP")

        user = db.query(User).filter(User.email == email).first()
        if not user:
            raise HTTPException(404, "User not found")

        user.password_hash = hash_password(new_password)
        db.commit()

        await redis_client.delete_otp(email)

        return {"message": "Password reset successful"}

    #  SUSPEND USER
    async def suspend_user_account(
        self, db: Session, target_user_id: UUID, reason: str, hours: int, admin_user: Any
    ) -> dict:

        user = db.query(User).filter(User.id == target_user_id).first()

        if not user:
            raise ValueError("User not found")

        user.is_suspended = True
        user.suspension_reason = reason
        user.suspended_until = datetime.utcnow() + timedelta(hours=hours)

        db.commit()
        db.refresh(user)

        send_otp_email(
            to_email=user.email,
            subject="Account Suspended",
            context={
                "title": "Account Suspended",
                "reason": reason,
                "duration": f"{hours} hours"
            }
        )

        await notification_manager.evict_user(str(user.id))

        return {
            "success": True,
            "message": "User suspended",
            "data": {
                "reason": reason,
                "until": user.suspended_until.isoformat()
            }
        }