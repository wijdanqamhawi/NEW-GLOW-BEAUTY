import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../api/categoriesApi";
import { useLanguageStore } from "../store/useLanguageStore";

export default function useCategories() {
  const language = useLanguageStore((state) => state.language);

  return useQuery({
    queryKey: ["categories", language],
    queryFn: getCategories,
    staleTime: 1000 * 60 * 5,
  });
}