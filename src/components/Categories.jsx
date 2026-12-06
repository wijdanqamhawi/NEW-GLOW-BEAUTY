import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import { useTranslation } from "react-i18next";

import useCategories from "../hooks/useCategories";
import CategoriesUI from "./CategoriesUI";

export default function Categories() {
  const { t } = useTranslation();

  const { data, isPending, isError } = useCategories();

  if (isPending) {
    return <CircularProgress />;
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