import axiosInstance from "./axiosInstance";

export const sendCode = async (data) => {
  const response = await axiosInstance.post(
    "/auth/Account/SendCode",
    data
  );

  return response.data;
};