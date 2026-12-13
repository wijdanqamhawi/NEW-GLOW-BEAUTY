import authAxiosInstance from "./authAxiosInstance";

export const addReview = async (productId, reviewData) => {
  const response = await authAxiosInstance.post(
    `/Products/${productId}/reviews`,
    {
      Rating: reviewData.rating,
      Comment: reviewData.comment,
    }
  );

  return response.data;
};