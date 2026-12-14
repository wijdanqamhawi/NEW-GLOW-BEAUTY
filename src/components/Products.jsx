import { useState } from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Pagination from "@mui/material/Pagination";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";

import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";

import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";

import useProducts from "../hooks/useProducts";
import ProductCard from "./ProductCard";

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const requestedCategory = Number(
    searchParams.get("categoryId")
  );

  const categoryId = [11, 20].includes(requestedCategory)
    ? requestedCategory
    : 11;

  const handleCategoryChange = (e) => {
    const params = new URLSearchParams(searchParams);

    params.set("categoryId", e.target.value);

    setSearchParams(params);
  };

  return (
    <ProductsContent
      key={categoryId}
      categoryId={categoryId}
      handleCategoryChange={handleCategoryChange}
    />
  );
}

function ProductsContent({
  categoryId,
  handleCategoryChange,
}) {
  const { t } = useTranslation();

  const [sortOption, setSortOption] = useState("");
  const [page, setPage] = useState(1);

  
  const [searchInput, setSearchInput] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [appliedFilters, setAppliedFilters] = useState({
    minPrice: "",
    maxPrice: "",
  });

  const [filterError, setFilterError] = useState("");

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
    appliedFilters.minPrice,
    appliedFilters.maxPrice,
    appliedSearch
  );

  const products = data?.data ?? [];
  const totalCount = data?.totalCount ?? 0;
  const currentLimit = data?.limit || limit;

  const totalPages = Math.ceil(
    totalCount / currentLimit
  );

  
  const handleSearch = (e) => {
    e.preventDefault();

    setAppliedSearch(searchInput.trim());
    setPage(1);
  };

  const handleClearSearch = () => {
    setSearchInput("");
    setAppliedSearch("");
    setPage(1);
  };


  const handleSortChange = (e) => {
    setSortOption(e.target.value);
    setPage(1);
  };

  
  const handlePageChange = (event, value) => {
    setPage(value);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  
  const handleApplyFilters = (e) => {
    e.preventDefault();

    if (
      (minPrice !== "" &&
        (!Number.isFinite(Number(minPrice)) ||
          Number(minPrice) < 0)) ||
      (maxPrice !== "" &&
        (!Number.isFinite(Number(maxPrice)) ||
          Number(maxPrice) < 0))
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

    setFilterError("");

    setAppliedFilters({
      minPrice,
      maxPrice,
    });

    setPage(1);
  };


  const handleClearFilters = () => {
    setMinPrice("");
    setMaxPrice("");

    setAppliedFilters({
      minPrice: "",
      maxPrice: "",
    });

    setFilterError("");
    setPage(1);
  };

  return (
    <Box
      sx={{
        p: { xs: 2, md: 4 },
        backgroundColor: "background.default",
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
        >
          {t("products.ourProducts")}
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            gap: 2,
          }}
        >
          <FormControl
            size="small"
            sx={{ width: { xs: "100%", sm: 200 } }}
          >
            <InputLabel id="category-label">
              {t("categories.title")}
            </InputLabel>

            <Select
              labelId="category-label"
              value={categoryId}
              label={t("categories.title")}
              onChange={handleCategoryChange}
            >
              <MenuItem value={11}>
                {t("categories.beautyProducts")}
              </MenuItem>

              <MenuItem value={20}>
                {t("categories.beautyCare")}
              </MenuItem>
            </Select>
          </FormControl>

          <FormControl
            size="small"
            sx={{ width: { xs: "100%", sm: 250 } }}
          >
            <InputLabel id="sort-label">
              {t("products.sort")}
            </InputLabel>

            <Select
              labelId="sort-label"
              value={sortOption}
              label={t("products.sort")}
              onChange={handleSortChange}
            >
              <MenuItem value="">
                {t("products.defaultSort")}
              </MenuItem>

              <MenuItem value="nameAsc">
                {t("products.nameAsc")}
              </MenuItem>

              <MenuItem value="nameDesc">
                {t("products.nameDesc")}
              </MenuItem>

              <MenuItem value="priceAsc">
                {t("products.priceLowToHigh")}
              </MenuItem>

              <MenuItem value="priceDesc">
                {t("products.priceHighToLow")}
              </MenuItem>

              <MenuItem value="rateAsc">
                {t("products.lowestRated")}
              </MenuItem>

              <MenuItem value="rateDesc">
                {t("products.highestRated")}
              </MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

     

      <Paper
        component="form"
        onSubmit={handleSearch}
        elevation={0}
        sx={{
          p: 3,
          mb: 3,
          border: 1,
          borderColor: "divider",
          backgroundColor: "background.paper",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 2,
          }}
        >
          <SearchOutlinedIcon color="primary" />

          <Typography
            variant="h6"
            color="primary.main"
          >
            {t("products.search")}
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: {
              xs: "column",
              sm: "row",
            },
            alignItems: {
              xs: "stretch",
              sm: "center",
            },
            gap: 2,
          }}
        >
          <TextField
            label={t("products.search")}
            placeholder={t("products.searchPlaceholder")}
            value={searchInput}
            onChange={(e) =>
              setSearchInput(e.target.value)
            }
            size="small"
            sx={{
              width: {
                xs: "100%",
                sm: 400,
              },
            }}
          />

          <Button
            type="submit"
            variant="contained"
            startIcon={<SearchOutlinedIcon />}
          >
            {t("products.searchButton")}
          </Button>

          <Button
            type="button"
            variant="outlined"
            onClick={handleClearSearch}
          >
            {t("products.clearSearch")}
          </Button>
        </Box>
      </Paper>

    

      <Paper
        component="form"
        onSubmit={handleApplyFilters}
        noValidate
        elevation={0}
        sx={{
          p: 3,
          mb: 4,
          border: 1,
          borderColor: "divider",
          backgroundColor: "background.paper",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 2,
          }}
        >
          <FilterAltOutlinedIcon color="primary" />

          <Typography
            variant="h6"
            color="primary.main"
          >
            {t("products.filter")}
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: {
              xs: "column",
              md: "row",
            },
            alignItems: {
              xs: "stretch",
              md: "center",
            },
            gap: 2,
          }}
        >
          <TextField
            label={t("products.minPrice")}
            type="number"
            size="small"
            value={minPrice}
            onChange={(e) => {
              setMinPrice(e.target.value);
              setFilterError("");
            }}
            slotProps={{
              htmlInput: {
                min: 0,
                step: "any",
              },
            }}
            sx={{
              width: {
                xs: "100%",
                md: 180,
              },
            }}
          />

          <TextField
            label={t("products.maxPrice")}
            type="number"
            size="small"
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(e.target.value);
              setFilterError("");
            }}
            slotProps={{
              htmlInput: {
                min: 0,
                step: "any",
              },
            }}
            sx={{
              width: {
                xs: "100%",
                md: 180,
              },
            }}
          />

          <Button
            type="submit"
            variant="contained"
          >
            {t("products.applyFilters")}
          </Button>

          <Button
            type="button"
            variant="outlined"
            onClick={handleClearFilters}
          >
            {t("products.clearFilters")}
          </Button>
        </Box>

        {filterError && (
          <Alert
            severity="warning"
            sx={{ mt: 2 }}
          >
            {t(filterError)}
          </Alert>
        )}
      </Paper>

   

      {isPending ? (
        <CircularProgress />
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
          <Grid container spacing={3}>
            {products.map((product) => (
              <Grid
                key={product.id}
                size={{ xs: 12, sm: 6, md: 3 }}
              >
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>

        

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
              mt: 5,
            }}
          >
            {totalPages > 1 && (
              <Pagination
                count={totalPages}
                page={page}
                onChange={handlePageChange}
                color="primary"
                shape="rounded"
                showFirstButton
                showLastButton
                siblingCount={1}
                boundaryCount={1}
                size="medium"
                getItemAriaLabel={(type, number) =>
                  t(`products.pagination.${type}`, {
                    page: number,
                  })
                }
              />
            )}

            <Typography
              variant="body2"
              color="text.secondary"
            >
              {t("products.showingProducts", {
                from: (page - 1) * currentLimit + 1,
                to: Math.min(
                  (page - 1) * currentLimit +
                    products.length,
                  totalCount
                ),
                total: totalCount,
              })}
            </Typography>
          </Box>
        </>
      )}
    </Box>
  );
}