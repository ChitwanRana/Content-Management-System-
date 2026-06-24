from fastapi import FastAPI, Depends, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer
from app.db import base
from app.middleware.auth_middleware import AuthMiddleware
from app.core.config import settings
from app.api.api_router import api_router

app = FastAPI(title="CMS Backend", version="1.0.0")

token_auth_scheme = HTTPBearer()

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=500,
        content={
            "success": False,
            "error": {
                "code": "INTERNAL_SERVER_ERROR",
                "message": f"An unexpected system exception occurred: {str(exc)}"
            }
        }
    )

# 1. Custom AuthMiddleware runs first on incoming request parsing pipelines.
app.add_middleware(AuthMiddleware)

# 2. CORSMiddleware is defined LAST in the file. FastAPI processes middleware in reverse order.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://cmsfrontend.z29.web.core.windows.net",
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*","PATCH"],
    allow_headers=["*"],
)
app.include_router(api_router, prefix="/api/v1")

@app.get("/")
def root():
    return {"message": "CMS Backend is running"}
