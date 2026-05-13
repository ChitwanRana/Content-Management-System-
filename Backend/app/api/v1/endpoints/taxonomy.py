from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import UUID
from typing import List

from app.db.debs import get_db
from app.models.cms import Category, Tag
from app.dependencies.auth import get_current_user
from pydantic import BaseModel
from fastapi.security import HTTPBearer

router = APIRouter(prefix="/taxonomy", tags=["Taxonomy"],dependencies=[Depends(HTTPBearer())])

# SCHEMAS
class CategoryCreate(BaseModel):
    name: str

class TagCreate(BaseModel):
    name: str


# CATEGORY
@router.post("/categories")
async def create_category(
    data: CategoryCreate,
    db: Session = Depends(get_db),
    user_id: UUID = Depends(get_current_user)
):
    try:
        category = Category(name=data.name)
        db.add(category)
        db.commit()
        db.refresh(category)
        return category
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("/categories", response_model=List[CategoryCreate])
async def list_categories(db: Session = Depends(get_db)):
    return db.query(Category).all()


@router.delete("/categories/{category_id}")
async def delete_category(
    category_id: UUID,
    db: Session = Depends(get_db),
    user_id: UUID = Depends(get_current_user)
):
    category = db.query(Category).filter(Category.id == category_id).first()

    if not category:
        raise HTTPException(status_code=404, detail="Category not found")

    db.delete(category)
    db.commit()

    return {"message": "Category deleted"}


# TAG
@router.post("/tags")
async def create_tag(
    data: TagCreate,
    db: Session = Depends(get_db),
    user_id: UUID = Depends(get_current_user)
):
    try:
        tag = Tag(name=data.name)
        db.add(tag)
        db.commit()
        db.refresh(tag)
        return tag
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.get("/tags", response_model=List[TagCreate])
async def list_tags(db: Session = Depends(get_db)):
    return db.query(Tag).all()


@router.delete("/tags/{tag_id}")
async def delete_tag(
    tag_id: UUID,
    db: Session = Depends(get_db),
    user_id: UUID = Depends(get_current_user)
):
    tag = db.query(Tag).filter(Tag.id == tag_id).first()

    if not tag:
        raise HTTPException(status_code=404, detail="Tag not found")

    db.delete(tag)
    db.commit()

    return {"message": "Tag deleted"}