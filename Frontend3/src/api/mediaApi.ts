import axiosInstance from "./axios";

export const mediaApi = {
  uploadMedia(
    formData: FormData
  ) {
    return axiosInstance.post(
      "/media",
      formData
    );
  },

  getPostMedia(
    postId: string
  ) {
    return axiosInstance.get(
      `/media/post/${postId}`
    );
  },

  deleteMedia(
    mediaId: string
  ) {
    return axiosInstance.delete(
      `/media/${mediaId}`
    );
  },
};