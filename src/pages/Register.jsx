import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { registerSchema } from "../validations/authSchemas";
import useRegister from "../hooks/useRegister";
import RegisterUI from "../components/RegisterUI";

export default function Register() {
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
        setServerError(
          response?.message || "Registration Failed"
        );
        return;
      }

      setSuccess(true);
      navigate("/login");

    } catch (err) {
      const responseData = err.response?.data;

      setServerError(
        (Array.isArray(responseData?.errors)
          ? responseData.errors.join(" ")
          : null) ||
        responseData?.message ||
        "Registration Failed"
      );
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