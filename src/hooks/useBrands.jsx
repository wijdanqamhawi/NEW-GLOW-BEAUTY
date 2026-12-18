import { useQuery } from "@tanstack/react-query";
import { getBrands } from "../api/brandsApi";
import { useLanguageStore } from "../store/useLanguageStore";

export default function useBrands(categoryId = "") {
  const language = useLanguageStore((state) => state.language);

  return useQuery({
    queryKey: ["brands", language, categoryId],
    queryFn: () => getBrands(categoryId),
    staleTime: 1000 * 60 * 5,
  });
}