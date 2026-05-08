from fastapi import FastAPI
from app.config.settings import settings
from app.core.logger import get_logger

logger = get_logger("Backend")

app = FastAPI(title=settings.app_name)

@app.on_event("startup")
def on_startup():
    logger.info("Backend started successfully.")

@app.get("/")
def root():
    logger.info("Root endpoint accessed.")
    return {"message": "Welcome to Backend"}
