from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer
from app.db import base
from app.middleware.auth_middleware import AuthMiddleware
from app.core.config import settings
from app.api.api_router import api_router

app = FastAPI(title="CMS Backend", version="1.0.0")

token_auth_scheme = HTTPBearer()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_middleware(AuthMiddleware)

app.include_router(api_router, prefix="/api/v1")

@app.get("/")
def root():
    return {"message": "CMS Backend is running"}

#FUTURE ENSURE:💡 How to get the "Lock Icon" then?Since we want the lock icon in Swagger but can't lock the whole router, 
# you handle it in your protected routes (like Posts or Profile) by adding the dependency there.
# In your future posts.py or profile.py, you will do this:pythonfrom app.api.v1.endpoints.auth import token_auth_scheme
#router = APIRouter(dependencies=[Depends(token_auth_scheme)])