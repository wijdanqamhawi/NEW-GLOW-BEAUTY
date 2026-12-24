import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import { registerSchema } from "../validations/authSchemas";
import useRegister from "../hooks/useRegister";
import RegisterUI from "../components/RegisterUI";

export default function Register() {
  const { t } = useTranslation();

  const navigate = useNavigate();

  const { mutateAsync: registerRequest } = useRegister();

  const [serverError, setServerError] = useState(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(registerSchema),
    mode: "onBlur",
  });

 const onSubmit = async (data) => {
  setServerError(null);
  setSuccess(false);

  try {
    const response = await registerRequest(data);

    if (response?.success === false) {
      setServerError(t("register.failed"));
      toast.error(t("register.failed"));
      return;
    }

    toast.success(t("register.success"));
    navigate("/login");

  } catch {
    setServerError(t("register.failed"));
    toast.error(t("register.failed"));
  }
};

  return (
    <RegisterUI
      register={register}
      errors={errors}
      isSubmitting={isSubmitting}
      serverError={serverError}
      success={success}
      onSubmit={handleSubmit(onSubmit)}
    />
  );
}