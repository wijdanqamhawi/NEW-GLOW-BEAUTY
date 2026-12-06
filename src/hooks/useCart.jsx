import { useQuery } from "@tanstack/react-query";
import { getItems } from "../api/cartApi";
import { useAuthStore } from "../store/useAuthStore";
import { useLanguageStore } from "../store/useLanguageStore";

export default function useCart() {
  const token = useAuthStore((state) => state.token);
  const language = useLanguageStore((state) => state.language);

  return useQuery({
    queryKey: ["cart", token, language],
    queryFn: getItems,
    enabled: !!token,
    staleTime: 1000 * 60 * 5,
  });
}