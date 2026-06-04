import { mediaApi } from "../api/mediaApi";

export const mediaService = {
  async upload(
    postId: string,
    file: File
  ): Promise<string> {
    const response =
      await mediaApi.upload(
        postId,
        file
      );

    return response.data.url;
  },
};