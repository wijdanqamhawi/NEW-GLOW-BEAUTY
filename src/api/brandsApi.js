import axiosInstance from "./axiosInstance";

export const getBrands = async (categoryId = "") => {
  const response = await axiosInstance.get("/Brands", {
    params: categoryId ? { categoryId } : {},
  });

  return response.data.response;
};