import axiosInstance from "./axiosInstance";

export const getProducts = async () => {
  const response = await axiosInstance.get("/Products");

  return response.data.response.data;
};

export const getProductById = async (id) => {
  const response = await axiosInstance.get(`/Products/${id}`);

  return response.data.response;
};

export const getProductsByCategory = async (categoryId) => {
  const response = await axiosInstance.get(
    `/Products/category/${categoryId}`
  );

  return response.data.response;
};