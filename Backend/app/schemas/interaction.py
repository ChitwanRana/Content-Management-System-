from pydantic import BaseModel, Field, field_validator, ConfigDict
from uuid import UUID
from datetime import datetime
from typing import Optional

class CommentCreate(BaseModel):
    post_id: UUID # Explicitly required so the service knows where to attach it
    content: str = Field(..., min_length=1, max_length=1000)
    
    @field_validator('content')
    @classmethod
    def sanitize_and_validate(cls, v: str) -> str:
        stripped = v.strip()
        if not stripped:
            raise ValueError('Comment content cannot be empty or whitespace')
        return stripped

class CommentRead(BaseModel):
    id: UUID
    content: str
    post_id: UUID
    user_id: Optional[UUID] = None
    created_at: datetime
    
    # We include user info if needed for the UI to show 'John Doe commented'
    # This can be expanded later with a UserMinRead schema
    model_config = ConfigDict(from_attributes=True)

class LikeToggle(BaseModel):
    """Used for the POST /likes endpoint"""
    post_id: UUID

class LikeResponse(BaseModel):
    """
    Returns the updated state after a toggle.
    Essential for 'optimistic UI' updates in React.
    """
    post_id: UUID
    total_likes: int
    is_liked_by_me: bool
