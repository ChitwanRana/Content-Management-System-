from pydantic import BaseModel, Field, EmailStr, field_validator, ConfigDict
from typing import Optional
from uuid import UUID
from datetime import datetime
from enum import Enum
from pydantic import BaseModel, EmailStr

# Use the same Enum from your model for type safety
class UserRole(str, Enum):
    ADMIN = "admin"
    AUTHOR = "author"

class ProfileRead(BaseModel):
    name: str
    avatar_url: Optional[str] = None
    model_config = ConfigDict(from_attributes=True)

class AuthRegister(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=8, max_length=24, description="Must include at least one number")
    name: str = Field(..., min_length=2, max_length=50)
    role: UserRole = UserRole.AUTHOR

    @field_validator('password')
    @classmethod
    def validate_password_complexity(cls, v: str) -> str:
        if not any(char.isdigit() for char in v):
            raise ValueError('Password must contain at least one number')
        if not any(char.isupper() for char in v):
            raise ValueError('Password must contain at least one uppercase letter')
        return v

    @field_validator('name')
    @classmethod
    def sanitize_name(cls, v: str) -> str:
        stripped = v.strip()
        if not stripped:
            raise ValueError('Name cannot be empty or just whitespace')
        return stripped

class AuthLogin(BaseModel):
    email: EmailStr
    password: str

class VerifyOTP(BaseModel):
    email: EmailStr
    otp: str = Field(..., min_length=6, max_length=6)

class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"

class TokenData(BaseModel):
    """Payload stored inside the JWT"""
    user_id: str
    role: UserRole

class UserRead(BaseModel):
    id: UUID
    email: EmailStr
    role: UserRole  # Use Enum here so frontend knows exactly what values to expect
    is_active: bool
    is_verified: bool
    created_at: datetime
    profile: Optional[ProfileRead] = None
    
    model_config = ConfigDict(from_attributes=True)

class UserUpdate(BaseModel):
    """Schema for profile/user updates"""
    name: Optional[str] = Field(None, min_length=2)
    avatar_url: Optional[str] = None



class ForgotPasswordRequest(BaseModel):
    email: EmailStr


class ResetPasswordRequest(BaseModel):
    email: EmailStr
    otp: str
    new_password: str

class ResendOTPRequest(BaseModel):
    email: EmailStr
