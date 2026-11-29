import authAxiosInstance from "./authAxiosInstance";

export const addToCart = async (productId) => {
  const response = await authAxiosInstance.post(
    "/Carts",
    {
      ProductId: productId,
      Count: 1,
    }
  );

  return response.data;
};