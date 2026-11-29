import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { loginSchema } from "../validations/authSchemas";
import useLogin from "../hooks/useLogin";
import LoginUI from "../components/LoginUI";

export default function Login() {
  const [serverError, setServerError] = useState(null);
  const [success, setSuccess] = useState(false);

  const login = useAuthStore((state) => state.login);

  const { mutateAsync: loginRequest } = useLogin();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(loginSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    setServerError(null);
    setSuccess(false);

    try {
      const response = await loginRequest(data);

      if (response?.success === false) {
        setServerError(
          response?.message || "Login Failed"
        );
        return;
      }

      const newToken = response?.accessToken;

      if (!newToken) {
        setServerError("Access token not found");
        return;
      }

      login(newToken);

      setSuccess(true);
      navigate("/home");

    } catch (err) {
      const message = err.response?.data?.message;
      const responseErrors = err.response?.data?.errors;

      setServerError(
        message ||
        (Array.isArray(responseErrors)
          ? responseErrors.join(" ")
          : null) ||
        "Login Failed"
      );
    }
  };

  return (
    <LoginUI
      register={register}
      errors={errors}
      isSubmitting={isSubmitting}
      serverError={serverError}
      success={success}
      onSubmit={handleSubmit(onSubmit)}
    />
  );
}