import axiosInstance from "./axiosInstance";

export const getSubCategories = async (categoryId) => {
  const response = await axiosInstance.get("/SubCategories", {
    params: { categoryId },
  });

  return response.data.response;
};