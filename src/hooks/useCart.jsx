import { useQuery } from "@tanstack/react-query";
import { getItems } from "../api/cartApi";
import { useAuthStore } from "../store/useAuthStore";

export default function useCart() {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ["cart", token],
    queryFn: getItems,
    enabled: !!token,
    staleTime: 1000 * 60 * 5,
  });
}