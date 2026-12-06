import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";

import useSendCode from "../hooks/useSendCode";
import { sendCodeSchema } from "../validations/authSchemas";
import SendCodeUI from "../components/SendCodeUI";

export default function SendCode() {
  const { t } = useTranslation();

  const navigate = useNavigate();

  const { mutateAsync: sendCode } = useSendCode();

  const [serverError, setServerError] = useState(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(sendCodeSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    setServerError(null);
    setSuccess(false);

    try {
      await sendCode(data);

      setSuccess(true);

      navigate("/reset-password", {
        state: { email: data.email },
      });
    } catch (err) {
      console.log(err.response);

      setServerError(t("sendCode.failed"));
    }
  };

  return (
    <SendCodeUI
      register={register}
      errors={errors}
      isSubmitting={isSubmitting}
      serverError={serverError}
      success={success}
      onSubmit={handleSubmit(onSubmit)}
    />
  );
}


