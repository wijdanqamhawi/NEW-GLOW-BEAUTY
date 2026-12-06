import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/productsApi";
import { useLanguageStore } from "../store/useLanguageStore";

export default function useProducts() {
  const language = useLanguageStore((state) => state.language);

  return useQuery({
    queryKey: ["products", language],
    queryFn: getProducts,
    staleTime: 1000 * 60 * 5,
  });
}