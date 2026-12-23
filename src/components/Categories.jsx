import { Alert, Box, Skeleton } from "@mui/material";
import { useTranslation } from "react-i18next";

import useCategories from "../hooks/useCategories";
import CategoriesUI from "./CategoriesUI";
import ProductSkeleton from "./ProductSkeleton";

export default function Categories() {
  const { t } = useTranslation();

  const { data, isPending, isError } = useCategories();

  if (isPending) {
    return (
      <Box sx={{ p: { xs: 2, md: 4 } }}>
        <Skeleton
          width="30%"
          height={50}
          sx={{ mx: "auto", mb: 3 }}
        />

        <ProductSkeleton count={8} />
      </Box>
    );
  }

  if (isError) {
    return (
      <Alert severity="error">
        {t("categories.loadError")}
      </Alert>
    );
  }

  return <CategoriesUI categories={data} />;
}