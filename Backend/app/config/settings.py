from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    app_name: str = "Backend"
    database_url: str = "sqlite:///./database.db"
    debug: bool = True

    class Config:
        env_file = ".env"
        igonre_extra = True 

settings = Settings()
