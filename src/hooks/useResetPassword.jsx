import { useMutation } from "@tanstack/react-query";
import { resetPassword } from "../api/authApi";

export default function useResetPassword() {
  return useMutation({
    mutationFn: resetPassword,
  });
}