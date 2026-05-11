from pydantic import BaseModel, Field, field_validator, ConfigDict
from typing import List, Dict, Any, Optional
from uuid import UUID
from datetime import datetime
from enum import Enum

class PostStatus(str, Enum):
    DRAFT = "draft"
    PUBLISHED = "published"

# --- Taxonomy ---
class CategoryRead(BaseModel):
    id: UUID
    name: str
    model_config = ConfigDict(from_attributes=True)

class TagRead(BaseModel):
    id: UUID
    name: str
    model_config = ConfigDict(from_attributes=True)

# --- Templates ---
class TemplateRead(BaseModel):
    id: UUID
    name: str
    schema_definition: Dict[str, Any] = Field(..., alias="schema") # Match DB column name
    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

# --- Posts (The Page Builder) ---
class PostBase(BaseModel):
    title: str = Field(..., min_length=5, max_length=200)
    content: List[Dict[str, Any]] = Field(..., description="List of JSON blocks for page builder")
    template_id: UUID

    @field_validator('content')
    @classmethod
    def validate_content_structure(cls, v: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        if not v:
            raise ValueError('Content cannot be empty. Add at least one block.')
        for block in v:
            if 'type' not in block:
                raise ValueError('Every block must have a "type" field')
            if 'data' not in block or not isinstance(block['data'], dict):
                raise ValueError('Every block must have a "data" dictionary')
        return v

class PostCreate(PostBase):
    category_ids: List[UUID] = []
    tag_ids: List[UUID] = []

class PostUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=5, max_length=200)
    content: Optional[List[Dict[str, Any]]] = None
    status: Optional[PostStatus] = None
    category_ids: Optional[List[UUID]] = None
    tag_ids: Optional[UUID] = None

class PostRead(BaseModel):
    id: UUID
    title: str
    content: List[Dict[str, Any]]
    status: PostStatus
    author_id: Optional[UUID]
    template_id: UUID
    categories: List[CategoryRead] = []
    tags: List[TagRead] = []
    published_at: Optional[datetime]
    created_at: datetime
    updated_at: datetime
    
    model_config = ConfigDict(from_attributes=True)
