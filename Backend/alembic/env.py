import os
from logging.config import fileConfig

from sqlalchemy import engine_from_config, pool
from alembic import context

from dotenv import load_dotenv

#  Load env variables
load_dotenv()

#  Import Base and load all models
from app.db.base import Base
import app.db.base  # ensures all models are loaded

# Alembic Config
config = context.config

#  Read DB values from .env
DB_USER = os.getenv("DB_USER")
DB_PASSWORD = os.getenv("DB_PASSWORD")
DB_HOST = os.getenv("DB_HOST")
DB_PORT = os.getenv("DB_PORT")
DB_NAME = os.getenv("DB_NAME")

DATABASE_URL = f"postgresql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

#  Inject DB URL into alembic
config.set_main_option("sqlalchemy.url", DATABASE_URL)

# Logging
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

#  Metadata
target_metadata = Base.metadata


#  Constraint filter (fix duplicate issue)
def include_object(obj, name, type_, reflected, compare_to):
    if name == "_user_post_like_uc":
        return False
    return True


#  OFFLINE MODE
def run_migrations_offline() -> None:
    context.configure(
        url=config.get_main_option("sqlalchemy.url"),
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()


#  ONLINE MODE
def run_migrations_online() -> None:
    connectable = engine_from_config(
        config.get_section(config.config_ini_section),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    with connectable.connect() as connection:
        context.configure(
            connection=connection,
            target_metadata=target_metadata,

            #  important comparisons
            compare_type=True,
            compare_server_default=True,
            compare_index=True,

            #  fix duplicate constraint loop
            include_object=include_object,
        )

        with context.begin_transaction():
            context.run_migrations()


#  RUN
if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
