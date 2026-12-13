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

import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";

import useProducts from "../hooks/useProducts";
import ProductCard from "./ProductCard";

export default function Products() {
  const { t } = useTranslation();

  const [searchParams] = useSearchParams();

  const categoryId = searchParams.get("categoryId");

  const [sortOption, setSortOption] = useState("");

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
    categoryId ? null : selectedSort?.sortBy,
    categoryId ? true : selectedSort?.ascending
  );

  return (
    <Box
      sx={{
        p: 4,
        backgroundColor: "background.default",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "stretch", sm: "center" },
          flexDirection: { xs: "column", sm: "row" },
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

        {!categoryId && (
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
              onChange={(e) =>
                setSortOption(e.target.value)
              }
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
        )}
      </Box>

      {isPending ? (
        <CircularProgress />
      ) : isError ? (
        <Alert severity="error">
          {t("products.loadError")}
        </Alert>
      ) : data.length === 0 ? (
        <Typography color="text.secondary">
          {t("products.empty")}
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {data.map((product) => (
            <Grid
              key={product.id}
              size={{ xs: 12, sm: 6, md: 3 }}
            >
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}