import { useQuery } from "@tanstack/react-query";
import { getSubCategories } from "../api/subCategoriesApi";
import { useLanguageStore } from "../store/useLanguageStore";

export default function useSubCategories(categoryId) {
  const language = useLanguageStore((state) => state.language);

  return useQuery({
    queryKey: ["subCategories", language, categoryId],
    queryFn: () => getSubCategories(categoryId),
    enabled: !!categoryId,
    staleTime: 1000 * 60 * 5,
  });
}