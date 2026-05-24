from azure.storage.blob import BlobServiceClient, ContentSettings  # type:ignore
from app.core.config import settings
from app.utils.blob_storage import generate_blob_path, generate_blob_url

blob_service_client = BlobServiceClient.from_connection_string(
    settings.AZURE_CONNECTION_STRING
)

def upload_file(file, user_id: str) -> str:
    """Uploads a file to Azure Blob Storage and returns its URL."""
    blob_path = generate_blob_path(file.filename, user_id)

    blob_client = blob_service_client.get_blob_client(
        container=settings.AZURE_CONTAINER_NAME, 
        blob=blob_path
    )

    blob_client.upload_blob(
        file.file,
        overwrite=True,
        content_settings=ContentSettings(content_type=file.content_type)
    )

    return generate_blob_url(blob_service_client.account_name, blob_path)
