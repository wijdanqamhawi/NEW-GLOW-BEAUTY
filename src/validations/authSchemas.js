import * as yup from "yup";

export const loginSchema = yup.object({
  email: yup
    .string()
    .required("validation.emailRequired")
    .email("validation.invalidEmail"),

  password: yup
    .string()
    .required("validation.passwordRequired")
    .min(6, "validation.passwordMin"),

  rememberMe: yup.boolean().default(false),
});

export const registerSchema = yup.object({
  fullName: yup
    .string()
    .required("validation.fullNameRequired"),

  userName: yup
    .string()
    .required("validation.userNameRequired"),

  email: yup
    .string()
    .required("validation.emailRequired")
    .email("validation.invalidEmail"),

  password: yup
    .string()
    .required("validation.passwordRequired")
    .min(6, "validation.passwordMin"),

  phoneNumber: yup
    .string()
    .required("validation.phoneRequired"),
});

export const sendCodeSchema = yup.object({
  email: yup
    .string()
    .required("validation.emailRequired")
    .email("validation.invalidEmail"),
});

export const resetPasswordSchema = yup.object({
  email: yup
    .string()
    .required("validation.emailRequired")
    .email("validation.invalidEmail"),

  code: yup
    .string()
    .required("validation.codeRequired"),

  newPassword: yup
    .string()
    .required("validation.newPasswordRequired")
    .min(6, "validation.passwordMin"),
});