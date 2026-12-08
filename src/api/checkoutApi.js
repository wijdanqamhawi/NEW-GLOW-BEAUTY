import authAxiosInstance from "./authAxiosInstance";

export const checkout = async (paymentMethod) => {
  const response = await authAxiosInstance.post("/Checkouts", {
    PaymentMethod: paymentMethod,
  });

  return response.data;
};