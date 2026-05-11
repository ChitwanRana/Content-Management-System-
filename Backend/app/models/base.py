import uuid
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy import Column, ForeignKey, Table
from sqlalchemy.dialects.postgresql import UUID

Base = declarative_base()

# Many-to-Many: Post <-> Category
post_categories = Table(
    "post_categories",
    Base.metadata,
    Column("post_id", UUID(as_uuid=True), ForeignKey("posts.id", ondelete="CASCADE")),
    Column("category_id", UUID(as_uuid=True), ForeignKey("categories.id", ondelete="CASCADE")),
)

# Many-to-Many: Post <-> Tag
post_tags = Table(
    "post_tags",
    Base.metadata,
    Column("post_id", UUID(as_uuid=True), ForeignKey("posts.id", ondelete="CASCADE")),
    Column("tag_id", UUID(as_uuid=True), ForeignKey("tags.id", ondelete="CASCADE")),
)
