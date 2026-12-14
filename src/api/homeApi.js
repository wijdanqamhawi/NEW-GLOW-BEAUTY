import axiosInstance from "./axiosInstance";

export const getHome = async (params = {}) => {
  const response = await axiosInstance.get("/Home", {
    params,
  });

  return response.data.response;
};