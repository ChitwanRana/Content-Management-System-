from pydantic import BaseModel, Field, field_validator, ConfigDict
from typing import List, Dict, Any, Optional
from uuid import UUID
from datetime import datetime
from enum import Enum
from app.utils.cms_constants import ALLOWED_BLOCK_TYPES, SECTION_TYPE

# ENUMS
class PostStatus(str, Enum):
    DRAFT = "draft"
    PUBLISHED = "published"

# Taxonomy
class CategoryRead(BaseModel):
    id: UUID
    name: str

    model_config = ConfigDict(from_attributes=True)

class TagRead(BaseModel):
    id: UUID
    name: str

    model_config = ConfigDict(from_attributes=True)

# Template Create
class TemplateCreate(BaseModel):
    name: str
    schema_definition: Dict[str, Any] = Field(..., alias="schema")

    model_config = ConfigDict(populate_by_name=True)

# Template Read
class TemplateRead(BaseModel):
    id: UUID
    name: str
    schema_definition: Dict[str, Any] = Field(..., alias="schema")

    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

# Block
class Block(BaseModel):
    id: str
    type: str
    data: Dict[str, Any]

    @field_validator("type")
    @classmethod
    def validate_block_type(cls, v: str):
        if v not in ALLOWED_BLOCK_TYPES:
            raise ValueError(f"Invalid block type: {v}")
        return v

# Column
class ColumnData(BaseModel):
    id: str
    blocks: List[Block]

    @field_validator("blocks")
    @classmethod
    def validate_blocks(cls, v):
        if not v:
            raise ValueError("Column must contain at least one block")
        return v

# Section Data
class SectionData(BaseModel):
    columns: List[ColumnData]

    @field_validator("columns")
    @classmethod
    def validate_columns(cls, v):
        if not v:
            raise ValueError("Section must have at least one column")
        return v

# Section
class Section(BaseModel):
    id: str
    type: str
    data: SectionData

    @field_validator("type")
    @classmethod
    def validate_section_type(cls, v):
        if v != SECTION_TYPE:  
            raise ValueError(f"Top-level type must be '{SECTION_TYPE}'")
        return v

# Posts (Page builder)
class PostBase(BaseModel):
    title: str = Field(..., min_length=5, max_length=200)
    content: List[Section]
    template_id: UUID

    @field_validator("content")
    @classmethod
    def validate_content_not_empty(cls, v):
        if not v:
            raise ValueError("Content cannot be empty. Add at least one section.")
        return v

class PostCreate(PostBase):
    category_ids: List[UUID] = []
    tag_names: List[str] = []


class PostUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=5, max_length=200)
    content: Optional[List[Section]] = None
    status: Optional[PostStatus] = None
    category_ids: Optional[List[UUID]] = None
    tag_names: Optional[List[str]] = None


class PostRead(BaseModel):
    id: UUID
    title: str
    content: List[Section]
    status: PostStatus
    author_id: Optional[UUID]
    template_id: UUID
    categories: List[CategoryRead] = []
    tags: List[TagRead] = []
    published_at: Optional[datetime]
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)