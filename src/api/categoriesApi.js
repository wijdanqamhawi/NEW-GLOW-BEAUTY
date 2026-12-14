import axiosInstance from "./axiosInstance";

export const getCategories = async () => {
  const response = await axiosInstance.get("/Categories", {
    params: {
      page: 1,
      limit: 14,
    },
  });

  return response.data.response.data;
};