import {
  Box,
  Alert,
  CircularProgress,
} from "@mui/material";

import { useAuthStore } from "../store/useAuthStore";
import { useTranslation } from "react-i18next";
import useHome from "../hooks/useHome";

import HomeSlider from "../components/HomeSlider";
import CategoriesUI from "../components/CategoriesUI";
import HomeProductSection from "../components/HomeProductSection";

function Home() {
  const token = useAuthStore((state) => state.token);
  const { t } = useTranslation();

  const { data, isPending, isError } = useHome();

  if (isPending) {
    return (
      <Box sx={{ textAlign: "center", py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Alert severity="error">
        {t("common.error")}
      </Alert>
    );
  }

  const categories = (data?.categories || []).filter(
    (category) =>
      category.id === 11 || category.id === 20
  );

  const categorySections = (
    data?.categorySections || []
  ).filter(
    (section) =>
      section.categoryId === 11 ||
      section.categoryId === 20
  );

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 72px)",
        bgcolor: "background.default",
        p: { xs: 2, md: 5 },
      }}
    >
      {token && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {t("home.welcomeBack")}
        </Alert>
      )}

      <HomeSlider banners={data?.banners || []} />

      <CategoriesUI categories={categories} />

      <HomeProductSection
        title={t("home.deals")}
        products={data?.deals || []}
      />

      <HomeProductSection
        title={t("home.newArrivals")}
        products={data?.newArrivals || []}
      />

      <HomeProductSection
        title={t("home.bestSellers")}
        products={data?.bestSellers || []}
      />

      <HomeProductSection
        title={t("home.topRated")}
        products={data?.topRated || []}
      />

      {categorySections.map((section) => (
        <HomeProductSection
          key={section.categoryId}
          title={section.categoryName}
          products={section.products}
          categoryId={section.categoryId}
        />
      ))}
    </Box>
  );
}

export default Home;