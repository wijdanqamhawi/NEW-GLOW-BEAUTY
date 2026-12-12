import authAxiosInstance from "./authAxiosInstance";

export const getProfile = async () => {
  const response = await authAxiosInstance.get("/Profile");
  return response.data;
};