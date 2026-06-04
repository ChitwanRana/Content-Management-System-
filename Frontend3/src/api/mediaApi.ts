import axiosInstance from "./axios";

export const mediaApi = {
  upload(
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

    return axiosInstance.post(
      "/media",
      formData,
      {
        headers: {
          "Content-Type":
            "multipart/form-data",
        },
      }
    );
  },

  getPostMedia(
    postId: string
  ) {
    return axiosInstance.get(
      `/media/post/${postId}`
    );
  },
};