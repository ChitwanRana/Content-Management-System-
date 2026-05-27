from app.services.rag.rag_engine import summarize_text
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from uuid import UUID
from pydantic import BaseModel
from app.services.rag.rag_engine import ask_question
from app.db.debs import get_db

from app.dependencies.auth import get_current_user
from fastapi.security import HTTPBearer
from app.models.cms import Post

router = APIRouter(prefix="/rag", tags=["RAG"], dependencies=[Depends(HTTPBearer())])


class QuestionRequest(BaseModel):
    question: str


@router.post("/{post_id}/summarize")
async def summarize_post(
    post_id: UUID,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    post = db.query(Post).filter(Post.id == post_id).first()

    if not post:
        raise HTTPException(404, "Post not found")

    if post.author_id != user.id:
        raise HTTPException(403, "Not allowed")
    
    if not post.content:
        raise HTTPException(400, "Post content is empty")


    summary = summarize_text(post.content)

    return {
        "success": True,
        "summary": summary
    }



@router.post("/{post_id}/ask")
async def ask_post(
    post_id: UUID,
    payload: QuestionRequest,
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):
    post = db.query(Post).filter(Post.id == post_id).first()

    if not post:
        raise HTTPException(404, "Post not found")

    if post.author_id != user.id:
        raise HTTPException(403, "Not allowed")

    if not post.content:
        raise HTTPException(400, "Post content is empty")

    answer = ask_question(post.content, payload.question)

    return {
        "success": True,
        "answer": answer
    }