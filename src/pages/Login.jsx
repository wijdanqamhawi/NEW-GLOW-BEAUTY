import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { loginSchema } from "../validations/authSchemas";
import useLogin from "../hooks/useLogin";
import LoginUI from "../components/LoginUI";

export default function Login() {
  const { t } = useTranslation();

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
      setServerError(t("login.failed"));
      toast.error(t("login.failed"));
      return;
    }

    const newToken = response?.accessToken;

    if (!newToken) {
      setServerError(t("login.tokenNotFound"));
      toast.error(t("login.tokenNotFound"));
      return;
    }

    login(newToken);
    toast.success(t("login.success"));

    navigate("/home", { replace: true });

  } catch (err) {
    setServerError(t("login.failed"));
    toast.error(t("login.failed"));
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