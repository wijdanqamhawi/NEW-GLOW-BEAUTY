import axiosInstance from "./axiosInstance";

export const addToCart = async (productId, token) => {
  const response = await axiosInstance.post(
    "/Carts",
    {
      ProductId: productId,
      Count: 1,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};