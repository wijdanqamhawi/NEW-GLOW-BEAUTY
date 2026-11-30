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

export const getItems = async () => {
  const response = await authAxiosInstance.get("/Carts");

  return response.data;
};

export const updateQuantity = async (productId, count) => {
  const response = await authAxiosInstance.patch(
    `/Carts/${productId}`,
    {
      count: count,
    }
  );

  return response.data;
};