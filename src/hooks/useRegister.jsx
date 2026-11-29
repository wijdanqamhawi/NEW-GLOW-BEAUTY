import { useMutation } from "@tanstack/react-query";
import { register } from "../api/authApi";

export default function useRegister() {
  return useMutation({
    mutationFn: register,
  });
}