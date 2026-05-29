# import random
# from datetime import datetime, timedelta, timezone
# from fastapi import HTTPException, BackgroundTasks
# from uuid import UUID
# from typing import Any
# from sqlalchemy.orm import Session

# from app.repository.auth_repo import AuthRepository
# from app.utils.redis_client import redis_manager
# from app.utils.email import send_otp_email
# from app.core.security import (
#     hash_password,
#     verify_password,
#     create_access_token,
#     create_refresh_token
# )
# from app.schemas.auth import AuthRegister, AuthLogin, VerifyOTP
# from app.models.auth import User
# from app.utils.websocket_manager import notification_manager
# from app.services.notification_service import create_and_send_notification
# from app.utils.google_auth import verify_google_token
# from app.models.auth import UserRole 

# class AuthService:
#     def __init__(self, repo: AuthRepository):
#         self.repo = repo

#     def generate_otp(self):
#         return str(random.randint(100000, 999999))

#     # REGISTER
#     async def register_user(self, data: AuthRegister, bg_tasks: BackgroundTasks):

#         user_exists = self.repo.get_user_by_email(data.email)
#         if user_exists:
#             raise HTTPException(status_code=400, detail="Email already registered")

#         limit_key = f"rl:reg:{data.email}"
#         if await redis_manager.is_rate_limited(limit_key, limit=50, window=3600):
#             raise HTTPException(status_code=429, detail="Too many attempts")

#         user = self.repo.create_user(
#             email=data.email,
#             password_hash=hash_password(data.password),
#             role=data.role,
#             name=data.name
#         )

#         otp = self.generate_otp()
#         await redis_manager.set_otp(data.email, otp)

#         email_context = {
#             "title": "Verify Your Account",
#             "name": data.name,
#             "message": "Use the following OTP to verify your account",
#             "otp": otp
#         }

#         bg_tasks.add_task(send_otp_email, data.email, "Verify your account", email_context)

#         return {"success": True, "message": "OTP sent"}

#     # VERIFY OTP
#     async def verify_otp(self, data: VerifyOTP):

#         stored_otp = await redis_manager.get_otp(data.email)

#         if not stored_otp or stored_otp != data.otp:
#             raise HTTPException(status_code=400, detail="Invalid OTP")

#         user = self.repo.get_user_by_email(data.email)
#         if not user:
#             raise HTTPException(status_code=404, detail="User not found")

#         self.repo.mark_user_verified(user.id)
#         await redis_manager.delete_otp(data.email)

#         try:
#             await create_and_send_notification(
#                 db=self.repo.db,
#                 user_id=str(user.id),
#                 sender_id=None,
#                 ntype="WELCOME",
#                 title="Welcome!",
#                 message="Start exploring 🚀"
#             )
#         except Exception as e:
#             print(e)

#         return {"success": True, "message": "Verified"}

#     # LOGIN 
#     async def login_user(self, data: AuthLogin):
#         refresh_token = create_refresh_token({"sub":str(user.id)})

#         await redis_manager.set_refresh_token(
#             str(user.id),
#             refresh_token,
#             60*60*24*7 #7 days
#         )
#         limit_key = f"rl:login:{data.email}"
#         if await redis_manager.is_rate_limited(limit_key, limit=50, window=9000):
#             raise HTTPException(status_code=429, detail="Too many attempts")

#         user = self.repo.get_user_by_email(data.email)

#         if not user or not verify_password(data.password, user.password_hash):
#             raise HTTPException(status_code=401, detail="Invalid credentials")

#         if not user.is_verified:
#             raise HTTPException(status_code=403, detail="Email not verified")

#         #  SUSPEND CHECK
#         if user.is_suspended:
#             if user.suspended_until and user.suspended_until > datetime.utcnow():
#                 raise HTTPException(
#                     status_code=403,
#                     detail={
#                         "message": "Account suspended",
#                         "reason": user.suspension_reason,
#                         "until": str(user.suspended_until)
#                     }
#                 )
#             else:
#                 user.is_suspended = False
#                 user.suspended_until = None
#                 user.suspension_reason = None
#                 self.repo.db.commit()

#         token_data = {
#             "sub": str(user.id),
#             "role": user.role.value
#         }

#         return {
#             "success": True,
#             "data": {
#                 "access_token": create_access_token(token_data),
#             }
#         }
        
#     # GOOGLE AUTH
#     async def google_auth_callback(self, token_str: str):
#         # 1. Verify token via your utility function
#         id_info = verify_google_token(token_str)
#         if not id_info:
#             raise HTTPException(status_code=401, detail="Invalid Google token")

#         email = id_info.get("email")
#         name = id_info.get("name")

#         if not email:
#             raise HTTPException(status_code=400, detail="Email not provided by Google")

#         # 2. Check if user already exists
#         user = self.repo.get_user_by_email(email)

#         if not user:
#             # 3. Create a new user if they don't exist
#             # Google users are automatically pre-verified
#             user = self.repo.create_user(
#                 email=email,
#                 password_hash=hash_password(str(random.randint(100000, 999999))), # Dummy password
#                 role=UserRole.AUTHOR, 
#                 name=name or "Google User"
#             )
#             self.repo.mark_user_verified(user.id)
#             profile_name = name or "Google User"

#         else:
#             # It's an existing user, pull from the database relationship safely
#             profile_name = user.profile.name if user.profile else (name or "Google User")

#             # Send welcome notification for new users
#             try:
#                 await create_and_send_notification(
#                     db=self.repo.db,
#                     user_id=str(user.id),
#                     sender_id=None,
#                     ntype="WELCOME",
#                     title="Welcome!",
#                     message="Start exploring 🚀"
#                 )
#             except Exception as e:
#                 print(f"Notification error: {e}")

#         # 4. Handle suspension checks (Matches your login logic)
#         if user.is_suspended:
#             if user.suspended_until and user.suspended_until > datetime.utcnow():
#                 raise HTTPException(
#                     status_code=403,
#                     detail={
#                         "message": "Account suspended",
#                         "reason": user.suspension_reason,
#                         "until": str(user.suspended_until)
#                     }
#                 )
#             else:
#                 user.is_suspended = False
#                 user.suspended_until = None
#                 user.suspension_reason = None
#                 self.repo.db.commit()

#         # 5. Generate application JWT tokens
#         token_data = {
#             "sub": str(user.id),
#             "role": user.role.value if hasattr(user.role, 'value') else str(user.role)
#         }

#         # FETCH PROFILE DETAILS SAFELY FOR THE FRONTEND
#         profile_name = "Google User"
#         avatar_url = id_info.get("picture") # Google provides a profile picture URL!
        
#         # If your User model has a profile relationship loaded
#         if hasattr(user, 'profile') and user.profile:
#             profile_name = user.profile.name or profile_name

#         return {
#             "success": True,
#             "access_token": create_access_token(token_data),
#             "refresh_token": create_refresh_token(token_data),
#             "message": "Google authentication successful",
#             "user": {
#                 "id": str(user.id),
#                 "email": user.email,
#                 "role": user.role.value if hasattr(user.role, 'value') else str(user.role),
#                 "is_active": user.is_active,
#                 "is_verified": user.is_verified,
#                 "created_at": datetime.utcnow().isoformat() + "Z", # Standardized ISO string
#                 "profile": {
#                     "name": profile_name,
#                     "avatar_url": avatar_url
#                 }
#             }
#         }


#     #  RESEND OTP
#     async def resend_otp(self, email: str, bg_tasks: BackgroundTasks):

#         limit_key = f"rl:resend:{email}"
#         if await redis_manager.is_rate_limited(limit_key, limit=2, window=600):
#             raise HTTPException(status_code=429, detail="Wait before resending")

#         otp = self.generate_otp()
#         await redis_manager.set_otp(email, otp)

#         email_context = {
#             "title": "OTP Resent",
#             "name": "User",
#             "message": "Here is your new OTP",
#             "otp": otp
#         }

#         bg_tasks.add_task(
#             send_otp_email,
#             email,
#             "Resend OTP",
#             email_context
#         )

#         return {"success": True, "message": "New OTP sent"}

#     # FORGOT PASSWORD  
#     async def send_forgot_password_otp(self, db, email: str):

#         user = db.query(User).filter(User.email == email).first()

#         if not user:
#             raise HTTPException(404, "User not found")

#         if user.is_suspended:
#             if user.suspended_until and user.suspended_until > datetime.utcnow():
#                 raise HTTPException(403, "User suspended")

#         otp = self.generate_otp()
#         await redis_manager.set_otp(email,otp,ttl=600)

#         db.commit()

#         send_otp_email(
#             to_email=user.email,
#             subject="Reset OTP",
#             context={"otp": otp}
#         )

#         return {"message": "OTP sent"}

#     # RESET PASSWORD  >
#     async def reset_password_with_otp(self, db, email: str, otp: str, new_password: str):

#         user = db.query(User).filter(User.email == email).first()

#         if not user:
#             raise HTTPException(404, "User not found")

#         if user.otp_code != otp:
#             raise HTTPException(400, "Invalid OTP")

#         if datetime.now(timezone.utc) > user.otp_expires_at:
#             raise HTTPException(400, "OTP expired")

#         user.password_hash = hash_password(new_password)
#         user.otp_code = None
#         user.otp_expires_at = None

#         db.commit()

#         return {"message": "Password reset"}

#     #  SUSPEND USER + EMAIL ADDED
#     async def suspend_user_account(
#         self, db: Session, target_user_id: UUID, reason: str, hours: int, admin_user: Any
#     ) -> dict:



#         user = db.query(User).filter(User.id == target_user_id).first()

#         if not user:
#             raise ValueError("User not found")


#         user.is_suspended = True
#         user.suspension_reason = reason
#         user.suspended_until = datetime.utcnow() + timedelta(hours=hours)

#         db.commit()
#         db.refresh(user)

#         #  EMAIL ADD
#         send_otp_email(
#             to_email=user.email,
#             subject="Account Suspended",
#             context={
#                 "title": "Account Suspended",
#                 "reason": reason,
#                 "duration": f"{hours} hours"
#             }
#         )

#         await notification_manager.evict_user(str(user.id))

#         return {
#             "success": True,
#             "message": "User suspended",
#             "data": {
#                 "reason": reason,
#                 "until": user.suspended_until.isoformat()
#             }
#         }

import random
from datetime import datetime, timedelta
from fastapi import HTTPException, BackgroundTasks
from uuid import UUID
from typing import Any
from sqlalchemy.orm import Session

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
from app.utils.websocket_manager import notification_manager
from app.services.notification_service import create_and_send_notification
from app.utils.google_auth import verify_google_token
from app.models.auth import UserRole


class AuthService:
    def __init__(self, repo: AuthRepository):
        self.repo = repo

    # ✅ OTP generator
    def generate_otp(self):
        return str(random.randint(100000, 999999))

    # ✅ REGISTER
    async def register_user(self, data: AuthRegister, bg_tasks: BackgroundTasks):
        email = data.email.lower()

        if self.repo.get_user_by_email(email):
            raise HTTPException(status_code=400, detail="Email already registered")

        limit_key = f"rl:reg:{email}"
        if await redis_manager.is_rate_limited(limit_key, limit=50, window=3600):
            raise HTTPException(status_code=429, detail="Too many attempts")

        user = self.repo.create_user(
            email=email,
            password_hash=hash_password(data.password),
            role=data.role,
            name=data.name
        )

        otp = self.generate_otp()
        await redis_manager.set_otp(email, otp, ttl=300)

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

    # ✅ VERIFY OTP
    async def verify_otp(self, data: VerifyOTP):
        email = data.email.lower()

        stored_otp = await redis_manager.get_otp(email)
        if not stored_otp or stored_otp != data.otp:
            raise HTTPException(status_code=400, detail="Invalid OTP")

        user = self.repo.get_user_by_email(email)
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        self.repo.mark_user_verified(user.id)
        await redis_manager.delete_otp(email)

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

    # ✅ LOGIN (CORE AUTH)
    async def login_user(self, data: AuthLogin):
        email = data.email.lower()

        # ✅ rate limit
        limit_key = f"rl:login:{email}"
        if await redis_manager.is_rate_limited(limit_key, limit=5, window=900):
            raise HTTPException(status_code=429, detail="Too many attempts")

        user = self.repo.get_user_by_email(email)

        if not user or not verify_password(data.password, user.password_hash):
            raise HTTPException(status_code=401, detail="Invalid credentials")

        if not user.is_verified:
            raise HTTPException(status_code=403, detail="Email not verified")

        # ✅ suspend check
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
        refresh_token = create_refresh_token({"sub": str(user.id)})

        # ✅ store refresh token in Redis
        await redis_manager.set_refresh_token(
            str(user.id),
            refresh_token,
            60 * 60 * 24 * 7
        )

        return {
            "success": True,
            "access_token": access_token,
            "refresh_token": refresh_token  # ⚠️ endpoint will move this to cookie
        }

    # ✅ GOOGLE AUTH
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

        # ✅ suspend check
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
        refresh_token = create_refresh_token({"sub": str(user.id)})

        await redis_manager.set_refresh_token(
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

    # ✅ RESEND OTP
    async def resend_otp(self, email: str, bg_tasks: BackgroundTasks):
        email = email.lower()

        limit_key = f"rl:resend:{email}"
        if await redis_manager.is_rate_limited(limit_key, limit=2, window=600):
            raise HTTPException(status_code=429, detail="Wait before resending")

        otp = self.generate_otp()
        await redis_manager.set_otp(email, otp, ttl=300)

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

    # ✅ FORGOT PASSWORD (REDIS ONLY)
    async def send_forgot_password_otp(self, db: Session, email: str):
        email = email.lower()

        user = db.query(User).filter(User.email == email).first()
        if not user:
            raise HTTPException(404, "User not found")

        otp = self.generate_otp()
        await redis_manager.set_otp(email, otp, ttl=600)

        send_otp_email(
            to_email=email,
            subject="Reset OTP",
            context={"otp": otp}
        )

        return {"message": "OTP sent"}

    # ✅ RESET PASSWORD (REDIS BASED)
    async def reset_password_with_otp(self, db: Session, email: str, otp: str, new_password: str):
        email = email.lower()

        stored_otp = await redis_manager.get_otp(email)

        if not stored_otp or stored_otp != otp:
            raise HTTPException(400, "Invalid OTP")

        user = db.query(User).filter(User.email == email).first()
        if not user:
            raise HTTPException(404, "User not found")

        user.password_hash = hash_password(new_password)
        db.commit()

        await redis_manager.delete_otp(email)

        return {"message": "Password reset successful"}

    # ✅ SUSPEND USER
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