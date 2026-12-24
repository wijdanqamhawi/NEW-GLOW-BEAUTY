import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { resetPasswordSchema } from "../validations/authSchemas";
import useResetPassword from "../hooks/useResetPassword";
import ResetPasswordUI from "../components/ResetPasswordUI";

export default function ResetPassword() {
  const { t } = useTranslation();

  const navigate = useNavigate();
  const location = useLocation();

  const { mutateAsync: resetPassword } = useResetPassword();

  const [serverError, setServerError] = useState(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(resetPasswordSchema),
    mode: "onBlur",
    defaultValues: {
      email: location.state?.email || "",
    },
  });

  const onSubmit = async (data) => {
  setServerError(null);
  setSuccess(false);

  try {
    const response = await resetPassword(data);

    if (response?.success === false) {
      setServerError(t("resetPassword.failed"));
      toast.error(t("resetPassword.failed"));
      return;
    }

    toast.success(t("resetPassword.success"));
    navigate("/login");

  } catch {
    setServerError(t("resetPassword.failed"));
    toast.error(t("resetPassword.failed"));
  }
};
  return (
    <ResetPasswordUI
      register={register}
      errors={errors}
      isSubmitting={isSubmitting}
      serverError={serverError}
      success={success}
      onSubmit={handleSubmit(onSubmit)}
    />
  );
}