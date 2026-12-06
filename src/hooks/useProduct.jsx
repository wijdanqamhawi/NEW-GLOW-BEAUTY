import { useQuery } from "@tanstack/react-query";
import { getProductById } from "../api/productsApi";
import { useLanguageStore } from "../store/useLanguageStore";

export default function useProduct(id) {
  const language = useLanguageStore((state) => state.language);

  return useQuery({
    queryKey: ["product", id, language],
    queryFn: () => getProductById(id),
    enabled: !!id,
  });
}