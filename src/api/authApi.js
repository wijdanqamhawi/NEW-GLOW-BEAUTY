import axiosInstance from "./axiosInstance";

export const sendCode = async (data) => {
  const response = await axiosInstance.post(
    "/auth/Account/SendCode",
    data
  );

  return response.data;
};

export const resetPassword = async (data) => {
  const response = await axiosInstance.patch(
    "/auth/Account/ResetPassword",
    data
  );

  return response.data;
};

export const login = async (data) => {
  const response = await axiosInstance.post(
    "/auth/Account/Login",
    {
      email: data.email,
      password: data.password,
    }
  );

  return response.data;
};

export const register = async (data) => {
  const response = await axiosInstance.post(
    "/auth/Account/Register",
    data
  );

  return response.data;
};