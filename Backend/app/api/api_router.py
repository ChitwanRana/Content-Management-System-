from fastapi import APIRouter
from app.api.v1.endpoints import auth,posts,templates,taxonomy,interaction,upload

api_router = APIRouter()

api_router.include_router(auth.router)
api_router.include_router(posts.router)
api_router.include_router(templates.router)
api_router.include_router(taxonomy.router)
api_router.include_router(interaction.router)
api_router.include_router(upload.router)
