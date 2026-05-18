from azure.storage.blob import BlobServiceClient, ContentSettings #type:ignore
from uuid import uuid4
from app.core.config import settings

blob_service_client = BlobServiceClient.from_connection_string(
    settings.AZURE_CONNECTION_STRING
)
def upload_file(file, user_id: str):
    file_name = f"{uuid4()}_{file.filename}"

    #  VERY IMPORTANT → user folder
    blob_path = f"{user_id}/{file_name}"

    blob_client = blob_service_client.get_blob_client(
        container=settings.AZURE_CONTAINER_NAME,
        blob=blob_path
    )

    blob_client.upload_blob(
        file.file,
        overwrite=True,
        content_settings=ContentSettings(content_type=file.content_type)
    )

    #  return correct URL
    url = f"https://{blob_service_client.account_name}.blob.core.windows.net/{settings.AZURE_CONTAINER_NAME}/{blob_path}"

    return url
