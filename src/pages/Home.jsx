import { Box, Alert,Skeleton } from "@mui/material";
import ProductSkeleton from "../components/ProductSkeleton";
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
    <Box sx={{ p: { xs: 2, md: 5 } }}>
      <Skeleton
        variant="rounded"
        animation="wave"
        sx={{
          height: { xs: 300, md: 450 },
          mb: 4,
        }}
      />

      <Skeleton width="30%" height={50} />

      <ProductSkeleton count={4} />

      <Skeleton width="30%" height={50} sx={{ mt: 4 }} />

      <ProductSkeleton count={4} />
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

  const categories = data?.categories || [];
  const categorySections = data?.categorySections || [];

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