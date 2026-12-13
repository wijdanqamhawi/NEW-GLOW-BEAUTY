import { useQuery } from "@tanstack/react-query";
import {
  getProducts,
  getProductsByCategory,
} from "../api/productsApi";

import { useLanguageStore } from "../store/useLanguageStore";

export default function useProducts(categoryId = null) {
  const language = useLanguageStore((state) => state.language);

  return useQuery({
    queryKey: ["products", language, categoryId],

    queryFn: () =>
      categoryId
        ? getProductsByCategory(categoryId)
        : getProducts(),

    staleTime: 1000 * 60 * 5,
  });
}