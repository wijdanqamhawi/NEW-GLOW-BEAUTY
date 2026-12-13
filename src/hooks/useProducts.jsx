import { useQuery } from "@tanstack/react-query";
import {
  getProducts,
  getProductsByCategory,
} from "../api/productsApi";

import { useLanguageStore } from "../store/useLanguageStore";

export default function useProducts(
  categoryId = null,
  sortBy = null,
  ascending = true
) {
  const language = useLanguageStore((state) => state.language);

  return useQuery({
    queryKey: [
      "products",
      language,
      categoryId,
      sortBy,
      ascending,
    ],

    queryFn: () =>
      categoryId
        ? getProductsByCategory(categoryId)
        : getProducts(
            sortBy ? { sortBy, ascending } : {}
          ),

    staleTime: 1000 * 60 * 5,
  });
}