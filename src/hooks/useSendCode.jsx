import { useMutation } from "@tanstack/react-query";
import { sendCode } from "../api/authApi";

export default function useSendCode() {
  return useMutation({
    mutationFn: sendCode,
  });
}