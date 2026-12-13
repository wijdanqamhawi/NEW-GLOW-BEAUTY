import axiosInstance from "./axiosInstance";

export const getCategories = async () => {
  const response = await axiosInstance.get("/Categories", {
    params: {
      page: 1,
      limit: 14,
    },
  });

  const categories = response.data.response.data;

  return categories.filter((category) =>
    [11, 20].includes(Number(category.id))
  );
};