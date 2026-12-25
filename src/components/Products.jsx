import { useState, useEffect } from "react";
import { Box, Grid, Typography, Alert } from "@mui/material";
import ProductSkeleton from "./ProductSkeleton";

import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";

import useProducts from "../hooks/useProducts";
import useCategories from "../hooks/useCategories";
import useBrands from "../hooks/useBrands";
import useSubCategories from "../hooks/useSubCategories";

import ProductCard from "./ProductCard";
import ProductSearch from "./ProductSearch";
import ProductFilters from "./ProductFilters";
import ProductSort from "./ProductSort";
import ProductPagination from "./ProductPagination";

export default function Products() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  const categoryId = Number(searchParams.get("categoryId")) || "";
  const brandId = Number(searchParams.get("brandId")) || "";
  const subCategoryId = Number(searchParams.get("subCategoryId")) || "";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const sortOption = searchParams.get("sort") || "";
  const appliedSearch = searchParams.get("search") || "";

  const appliedMinPrice = searchParams.get("minPrice") || "";
  const appliedMaxPrice = searchParams.get("maxPrice") || "";
  const appliedMinRate = searchParams.get("minRate") || "";
  const appliedMaxRate = searchParams.get("maxRate") || "";

  const [searchInput, setSearchInput] = useState(appliedSearch);
  const [minPrice, setMinPrice] = useState(appliedMinPrice);
  const [maxPrice, setMaxPrice] = useState(appliedMaxPrice);
  const [minRate, setMinRate] = useState(appliedMinRate);
  const [maxRate, setMaxRate] = useState(appliedMaxRate);
  const [filterError, setFilterError] = useState("");

  useEffect(() => {
    setSearchInput(appliedSearch);
    setMinPrice(appliedMinPrice);
    setMaxPrice(appliedMaxPrice);
    setMinRate(appliedMinRate);
    setMaxRate(appliedMaxRate);
    setFilterError("");
  }, [
    appliedSearch,
    appliedMinPrice,
    appliedMaxPrice,
    appliedMinRate,
    appliedMaxRate,
  ]);

  const updateParams = (values, resetPage = true) => {
    const params = new URLSearchParams(searchParams);

    Object.entries(values).forEach(([key, value]) => {
      if (value === "" || value === null) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    if (resetPage) {
      params.delete("page");
    }

    setSearchParams(params);
  };

  const {
    data: categories = [],
    isPending: categoriesLoading,
    isError: categoriesError,
  } = useCategories();

  const {
    data: brands = [],
    isPending: brandsLoading,
    isError: brandsError,
  } = useBrands(categoryId);

  const {
    data: subCategories = [],
    isPending: subCategoriesLoading,
    isError: subCategoriesError,
  } = useSubCategories(categoryId);

  const limit = 8;

  const sortOptions = {
    nameAsc: { sortBy: "name", ascending: true },
    nameDesc: { sortBy: "name", ascending: false },
    priceAsc: { sortBy: "price", ascending: true },
    priceDesc: { sortBy: "price", ascending: false },
    rateAsc: { sortBy: "rate", ascending: true },
    rateDesc: { sortBy: "rate", ascending: false },
  };

  const selectedSort = sortOptions[sortOption];

  const { data, isPending, isError } = useProducts(
    categoryId,
    selectedSort?.sortBy,
    selectedSort?.ascending,
    page,
    limit,
    appliedMinPrice,
    appliedMaxPrice,
    appliedSearch,
    appliedMinRate,
    appliedMaxRate,
    brandId,
    subCategoryId
  );

  const products = data?.data ?? [];
  const totalCount = data?.totalCount ?? 0;
  const currentLimit = data?.limit || limit;
  const totalPages = Math.ceil(totalCount / currentLimit);

  const handleCategoryChange = (e) => {
    updateParams({
      categoryId: e.target.value,
      brandId: "",
      subCategoryId: "",
    });
  };

  const handleBrandChange = (e) => {
    updateParams({ brandId: e.target.value });
  };

  const handleSubCategoryChange = (e) => {
    updateParams({ subCategoryId: e.target.value });
  };

  const handleSortChange = (e) => {
    updateParams({ sort: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    updateParams({ search: searchInput.trim() });
  };

  const handleClearSearch = () => {
    setSearchInput("");
    updateParams({ search: "" });
  };

  const handlePageChange = (event, value) => {
    updateParams({ page: value }, false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleApplyFilters = (e) => {
    e.preventDefault();

    if (
      !Number.isFinite(Number(minPrice)) ||
      !Number.isFinite(Number(maxPrice)) ||
      Number(minPrice) < 0 ||
      Number(maxPrice) < 0
    ) {
      setFilterError("products.invalidPrice");
      return;
    }

    if (
      minPrice !== "" &&
      maxPrice !== "" &&
      Number(minPrice) > Number(maxPrice)
    ) {
      setFilterError("products.invalidPriceRange");
      return;
    }

    if (
      minRate !== "" &&
      maxRate !== "" &&
      Number(minRate) > Number(maxRate)
    ) {
      setFilterError("products.invalidRateRange");
      return;
    }

    setFilterError("");

    updateParams({
      minPrice,
      maxPrice,
      minRate,
      maxRate,
    });
  };

  const handleClearFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    setMinRate("");
    setMaxRate("");
    setFilterError("");

    updateParams({
      minPrice: "",
      maxPrice: "",
      minRate: "",
      maxRate: "",
    });
  };

  return (
    <Box
      sx={{
        p: { xs: 2, md: 4 },
        bgcolor: "background.default",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "stretch", md: "center" },
          flexDirection: { xs: "column", md: "row" },
          gap: 2,
          mb: 3,
        }}
      >
        <Typography
          variant="h4"
          color="primary.main"
          sx={{
            fontSize: { xs: 24, sm: 28, md: 34 },
          }}
        >
          {t("products.ourProducts")}
        </Typography>

        <ProductSort
          categories={categories}
          categoryId={categoryId}
          handleCategoryChange={handleCategoryChange}
          sortOption={sortOption}
          handleSortChange={handleSortChange}
          categoriesLoading={categoriesLoading}
          categoriesError={categoriesError}
          brands={brands}
          brandId={brandId}
          handleBrandChange={handleBrandChange}
          brandsLoading={brandsLoading}
          brandsError={brandsError}
          subCategories={subCategories}
          subCategoryId={subCategoryId}
          handleSubCategoryChange={handleSubCategoryChange}
          subCategoriesLoading={subCategoriesLoading}
          subCategoriesError={subCategoriesError}
        />
      </Box>

      {categoriesError && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {t("common.error")}
        </Alert>
      )}

      <ProductSearch
        searchInput={searchInput}
        setSearchInput={setSearchInput}
        handleSearch={handleSearch}
        handleClearSearch={handleClearSearch}
      />

      <ProductFilters
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        minRate={minRate}
        setMinRate={setMinRate}
        maxRate={maxRate}
        setMaxRate={setMaxRate}
        filterError={filterError}
        setFilterError={setFilterError}
        handleApplyFilters={handleApplyFilters}
        handleClearFilters={handleClearFilters}
      />

      {isPending ? (
        <ProductSkeleton count={8} />
      ) : isError ? (
        <Alert severity="error">
          {t("products.loadError")}
        </Alert>
      ) : products.length === 0 ? (
        <Typography color="text.secondary">
          {t("products.empty")}
        </Typography>
      ) : (
        <>
          <Grid container spacing={{ xs: 2, md: 3 }}>
            {products.map((product) => (
              <Grid
                key={product.id}
                size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
              >
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>

          <ProductPagination
            page={page}
            totalPages={totalPages}
            totalCount={totalCount}
            currentLimit={currentLimit}
            productsCount={products.length}
            handlePageChange={handlePageChange}
          />
        </>
      )}
    </Box>
  );
}