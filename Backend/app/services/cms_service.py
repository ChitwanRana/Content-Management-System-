import json
from typing import Optional
from uuid import UUID

from sqlalchemy.orm import Session

from app.models.cms import Template, Post
from app.schemas.cms import PostCreate, PostUpdate
from app.repository.cms_repo import CMSRepo

from app.utils.content_cleaner import clean_content
from app.services.validators.content_validator import validate_content
from app.services.validators.template_validator import validate_template_schema
from app.utils.redis_client import redis_manager


class CMSService:

    def __init__(self):
        self.repo = CMSRepo()

    # CREATE POST
    async def create_post(
        self,
        db: Session,
        data: PostCreate,
        author_id: UUID
    ) -> Post:

        template = db.query(Template).filter(Template.id == data.template_id).first()
        if not template:
            raise Exception("Template not found")

        validate_template_schema(template.schema)

        cleaned_content = clean_content(
            [section.model_dump() for section in data.content]
        )

        validate_content(cleaned_content, template.schema)

        post = self.repo.create_post(
            db=db,
            title=data.title,
            content=cleaned_content,
            template_id=data.template_id,
            author_id=author_id,
            category_ids=data.category_ids,
            tag_ids=data.tag_ids
        )

        return post

    # GET POST (CACHE )
    async def get_post(self, db: Session, post_id: UUID):

        cache_key = f"post:{post_id}"

        # 1. Check cache
        cached = await redis_manager.client.get(cache_key)
        if cached:
            return json.loads(cached)

        # 2. DB fallback
        post = self.repo.get_post_by_id(db, post_id)
        if not post:
            raise Exception("Post not found")

        # 3. Normalize response (IMPORTANT)
        cache_data = {
            "id": str(post.id),
            "title": post.title,
            "content": post.content,
            "status": post.status
        }

        # 4. Cache
        await redis_manager.client.setex(
            cache_key,
            300,
            json.dumps(cache_data)
        )

        # Return SAME shape as cache (avoid inconsistency)
        return cache_data


    async def update_post(
        self,
        db: Session,
        post_id: UUID,
        data: PostUpdate,
        user_id: UUID
    ) -> Post:

        post = self.repo.get_post_by_id(db, post_id)
        if not post:
            raise Exception("Post not found")

        if post.author_id != user_id:
            raise Exception("Not allowed to edit this post")

        cleaned_content = None

        if data.content is not None:
            template = db.query(Template).filter(
                Template.id == post.template_id
            ).first()

            cleaned_content = clean_content(
                [section.model_dump() for section in data.content]
            )

            validate_content(cleaned_content, template.schema)

        updated_post = self.repo.update_post(
            db=db,
            post=post,
            title=data.title,
            content=cleaned_content,
            status=data.status.value if data.status else None,
            category_ids=data.category_ids,
            tag_ids=data.tag_ids,
        )

        # VERY IMPORTANT: cache invalidation
        await redis_manager.client.delete(f"post:{post_id}")

        return updated_post


    async def publish_post(
        self,
        db: Session,
        post_id: UUID,
        user_id: UUID
    ) -> Post:

        post = self.repo.get_post_by_id(db, post_id)
        if not post:
            raise Exception("Post not found")

        if post.author_id != user_id:
            raise Exception("Not allowed to publish this post")

        updated = self.repo.set_post_status(
            db=db,
            post=post,
            status="published",
            publish=True
        )

        # VERY IMPORTANT: cache invalidation
        await redis_manager.client.delete(f"post:{post_id}")

        return updated


    async def delete_post(
        self,
        db: Session,
        post_id: UUID,
        user_id: UUID
    ):

        post = self.repo.get_post_by_id(db, post_id)
        if not post:
            raise Exception("Post not found")

        if post.author_id != user_id:
            raise Exception("Not allowed to delete this post")

        deleted = self.repo.soft_delete_post(db, post)

        # VERY IMPORTANT: cache invalidation
        await redis_manager.client.delete(f"post:{post_id}")

        return deleted


    # LIST POSTS (No Cache here)
    async def list_posts(
        self,
        db: Session,
        skip: int = 0,
        limit: int = 10,
        author_id: Optional[UUID] = None,
        status: Optional[str] = None,
    ):
        return self.repo.list_posts(
            db=db,
            skip=skip,
            limit=limit,
            author_id=author_id,
            status=status
        )