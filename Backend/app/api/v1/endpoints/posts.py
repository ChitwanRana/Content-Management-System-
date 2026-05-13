from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import UUID

from app.db.debs import get_db
from app.services.cms_service import CMSService
from app.schemas.cms import PostCreate, PostUpdate, PostRead
from app.dependencies.auth import get_current_user
from fastapi.security import HTTPBearer

router = APIRouter(prefix="/posts", tags=["Posts"],dependencies=[Depends(HTTPBearer())])

service = CMSService()

# CREATE POST
@router.post("/", response_model=PostRead)
async def create_post(
    data: PostCreate,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    try:
        return await service.create_post(db, data, user.id)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


# GET SINGLE POST
@router.get("/{post_id}", response_model=PostRead)
async def get_post(
    post_id: UUID,
    db: Session = Depends(get_db)
):
    try:
        return await service.get_post(db, post_id)
    except Exception:
        raise HTTPException(status_code=404, detail="Post not found")


# UPDATE POST
@router.put("/{post_id}", response_model=PostRead)
async def update_post(
    post_id: UUID,
    data: PostUpdate,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    try:
        return await service.update_post(db, post_id, data, user.id)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


# DELETE POST
@router.delete("/{post_id}")
async def delete_post(
    post_id: UUID,
    db: Session = Depends(get_db),
    user= Depends(get_current_user)
):
    try:
        await service.delete_post(db, post_id, user.id)
        return {"message": "Post deleted successfully"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


# LIST POSTS
@router.get("/", response_model=list[PostRead])
async def list_posts(
    skip: int = 0,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    return await service.list_posts(db, skip=skip, limit=limit)


# PUBLISH POST
@router.post("/{post_id}/publish", response_model=PostRead)
async def publish_post(
    post_id: UUID,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    try:
        return await service.publish_post(db, post_id, user.id)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))