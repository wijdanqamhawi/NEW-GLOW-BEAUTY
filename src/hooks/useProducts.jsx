import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/productsApi";
import { useLanguageStore } from "../store/useLanguageStore";

export default function useProducts(
  categoryId = "",
  sortBy = null,
  ascending = true,
  page = 1,
  limit = 8,
  minPrice = "",
  maxPrice = "",
  search = "",
  minRate = "",
  maxRate = "",
  brandId = ""
) {
  const language = useLanguageStore((state) => state.language);

  const selectedCategory = categoryId
    ? Number(categoryId)
    : "";
  const selectedBrand = brandId
    ? Number(brandId)
    : "";


  const searchTerm = search.trim();

  return useQuery({
    queryKey: [
      "products",
      language,
      selectedCategory,
      sortBy,
      ascending,
      page,
      limit,
      minPrice,
      maxPrice,
      searchTerm,
      minRate,
      maxRate,
      selectedBrand,
    ],

    queryFn: () =>
      getProducts({
        ...(selectedCategory
          ? { categoryId: selectedCategory }
          : {}),
        ...(selectedBrand
          ? { brandId: selectedBrand }
          : {}),
        page,
        limit,
        ...(sortBy ? { sortBy, ascending } : {}),
        ...(minPrice !== "" ? { minPrice: Number(minPrice) } : {}),
        ...(maxPrice !== "" ? { maxPrice: Number(maxPrice) } : {}),
        ...(searchTerm ? { search: searchTerm } : {}),
        ...(minRate !== "" ? { minRate: Number(minRate) } : {}),
        ...(maxRate !== "" ? { maxRate: Number(maxRate) } : {}),
      }),

    staleTime: 1000 * 60 * 5,
  });
}