import { mediaApi } from "../api/mediaApi";

export const mediaService = {
  async uploadMedia(
    postId: string,
    file: File
  ) {
    const formData =
      new FormData();

    formData.append(
      "post_id",
      postId
    );

    formData.append(
      "file",
      file
    );

    const response =
      await mediaApi.uploadMedia(
        formData
      );

    return response.data;
  },
};