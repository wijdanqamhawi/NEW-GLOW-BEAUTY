import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/productsApi";
import { useLanguageStore } from "../store/useLanguageStore";

export default function useProducts(
  categoryId = 11,
  sortBy = null,
  ascending = true,
  page = 1,
  limit = 8
) {
  const language = useLanguageStore((state) => state.language);

  const allowedCategories = [11, 20];

  const selectedCategory = allowedCategories.includes(
    Number(categoryId)
  )
    ? Number(categoryId)
    : 11;

  return useQuery({
    queryKey: [
      "products",
      language,
      selectedCategory,
      sortBy,
      ascending,
      page,
      limit,
    ],

    queryFn: () =>
      getProducts({
        categoryId: selectedCategory,
        page,
        limit,
        ...(sortBy ? { sortBy, ascending } : {}),
      }),

    staleTime: 1000 * 60 * 5,
  });
}