import random
from datetime import datetime, timezone
from fastapi import HTTPException, status, BackgroundTasks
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

class AuthService:
    def __init__(self, repo: AuthRepository):
        self.repo = repo

    async def register_user(self, data: AuthRegister, bg_tasks: BackgroundTasks):
        # 1. Check if user exists
        if self.repo.get_user_by_email(data.email):
            raise HTTPException(status_code=400, detail="Email already registered")

        # 2. Rate Limit Check (Prevent registration spam)
        limit_key = f"rl:reg:{data.email}"
        if await redis_manager.is_rate_limited(limit_key, limit=3, window=3600):
            raise HTTPException(status_code=429, detail="Too many attempts. Try again in an hour.")

        # 3. Create User (Hashed password)
        user = self.repo.create_user(
            email=data.email,
            password_hash=hash_password(data.password),
            role=data.role,
            name=data.name
        )

        # 4. Generate OTP & Store in Redis (Requirement #1)
        otp = f"{random.randint(100000, 999999)}"
        await redis_manager.set_otp(data.email, otp)
        # 5. Create the context dictionary

        email_context = {
            "name": data.name,
            "otp": otp,
            "year": datetime.now().year
        }

        # 6. Background Task: Send Email
        bg_tasks.add_task(send_otp_email, data.email, otp, email_context)

        return {"success": True, "message": "OTP sent to email. Please verify."}

    async def verify_otp(self, data: VerifyOTP):
        # 1. Fetch OTP from Redis
        stored_otp = await redis_manager.get_otp(data.email)
        
        if not stored_otp or stored_otp != data.otp:
            raise HTTPException(status_code=400, detail="Invalid or expired OTP")

        # 2. Mark user as verified in DB
        user = self.repo.get_user_by_email(data.email)
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
            
        self.repo.mark_user_verified(user.id)

        # 3. Clean up Redis
        await redis_manager.delete_otp(data.email)

        return {"success": True, "message": "Email verified successfully."}

    async def login_user(self, data: AuthLogin):
        # 1. Throttling/Rate Limiting (Requirement #2)
        limit_key = f"rl:login:{data.email}"
        if await redis_manager.is_rate_limited(limit_key, limit=5, window=900):
            raise HTTPException(status_code=429, detail="Too many login attempts. Locked for 15 mins.")

        # 2. Verify User
        user = self.repo.get_user_by_email(data.email)
        if not user or not verify_password(data.password, user.password_hash):
            raise HTTPException(status_code=401, detail="Invalid email or password")

        if not user.is_verified:
            raise HTTPException(status_code=403, detail="Email not verified")

        # 3. Generate Tokens
        token_data = {"sub": str(user.id), "role": user.role.value}
        access = create_access_token(token_data)
        refresh = create_refresh_token(token_data)

        return {
            "success": True,
            "data": {
                "access_token": access,
                "refresh_token": refresh,
                "user": {
                    "email": user.email,
                    "role": user.role
                }
            }
        }

    async def resend_otp(self, email: str, bg_tasks: BackgroundTasks):
        # Throttling resend
        limit_key = f"rl:resend:{email}"
        if await redis_manager.is_rate_limited(limit_key, limit=2, window=600):
            raise HTTPException(status_code=429, detail="Wait 10 minutes before resending.")

        otp = f"{random.randint(100000, 999999)}"
        await redis_manager.set_otp(email, otp)
        email_context = {"otp": otp} 
        bg_tasks.add_task(send_otp_email, email, otp, email_context)
        
        return {"success": True, "message": "New OTP sent."}
