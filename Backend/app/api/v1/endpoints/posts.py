from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from uuid import UUID

from app.db.debs import get_db
from app.services.cms_service import CMSService
from app.schemas.cms import PostCreate, PostUpdate
from app.dependencies.auth import get_current_user
from fastapi.security import HTTPBearer
from app.models.cms import Post


router = APIRouter(prefix="/posts", tags=["Posts"], dependencies=[Depends(HTTPBearer())])
service = CMSService()

@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_post(
    data: PostCreate,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    try:
        post = await service.create_post(db, data, user.id)
        return {
            "success": True,
            "data": post,
            "message": "Post created successfully"
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={"success": False, "error": {"code": "POST_CREATION_FAILED", "message": str(e)}}
        )
    
@router.get("/my-published")
async def get_my_published_posts(
    skip: int = 0,
    limit: int = 10,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    posts = db.query(Post)\
        .filter(
            Post.author_id == user.id,
            Post.status == "published"
        )\
        .offset(skip)\
        .limit(limit)\
        .all()
 
    return {
        "success": True,
        "data": posts,
        "message": "Published posts fetched"
    }
 
@router.get("/my-drafts")
async def get_my_draft_posts(
    skip: int = 0,
    limit: int = 10,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    posts = db.query(Post)\
        .filter(
            Post.author_id == user.id,
            Post.status == "draft"
        )\
        .offset(skip)\
        .limit(limit)\
        .all()
 
    return {
        "success": True,
        "data": posts,
        "message": "Draft posts fetched"
    }
 
# LIST POSTS
@router.get("/published")
async def list_published_posts(
    skip: int = 0,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    posts = db.query(Post)\
        .filter(Post.status == "published")\
        .offset(skip)\
        .limit(limit)\
        .all()

    return {
        "success": True,
        "data": posts,
        "message": "Published posts fetched successfully"
    }


@router.get("/{post_id}")
async def get_post_by_id(
    post_id: UUID,
    db: Session = Depends(get_db)
):
    try:
        post = await service.get_post(db, post_id)
        return {
            "success": True,
            "data": post,
            "message": "Post retrieved successfully"
        }
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"success": False, "error": {"code": "POST_NOT_FOUND", "message": "Post not found"}}
        )

@router.put("/{post_id}")
async def update_post(
    post_id: UUID,
    data: PostUpdate,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    try:
        post = await service.update_post(db, post_id, data, user.id)
        return {
            "success": True,
            "data": post,
            "message": "Post updated successfully"
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={"success": False, "error": {"code": "POST_UPDATE_FAILED", "message": str(e)}}
        )

# DELETE POST
@router.delete("/{post_id}")
async def hard_delete_post(
    post_id: UUID,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    try:
        await service.delete_post(db, post_id, user)
        return {
            "success": True,
            "data": {},
            "message": "Post deleted successfully"
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={"success": False, "error": {"code": "POST_DELETE_FAILED", "message": str(e)}}
        )


# PUBLISH POST
@router.post("/{post_id}/publish")
async def publish_post(
    post_id: UUID,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    try:
        post = await service.publish_post(db, post_id, user.id)
        return {
            "success": True,
            "data": post,
            "message": "Post published successfully"
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={"success": False, "error": {"code": "POST_PUBLISH_FAILED", "message": str(e)}}
        )

# UNPUBLISH POST
@router.patch("/{post_id}/unpublish")
async def unpublish_post(
    post_id: UUID,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    try:
        post = await service.unpublish_post(
            db,
            post_id,
            user.id
        )

        return {
            "success": True,
            "data": post,
            "message": "Post moved to draft"
        }

    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail={
                "success": False,
                "error": {
                    "code": "POST_UNPUBLISH_FAILED",
                    "message": str(e)
                }
            }
        )