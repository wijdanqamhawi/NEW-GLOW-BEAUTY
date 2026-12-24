import {
  Box,
  Container,
  Grid,
Skeleton,
  Alert,
} from "@mui/material";

import { useTranslation } from "react-i18next";

import ProductImage from "./ProductImage";
import ProductInfo from "./ProductInfo";
import ProductReviews from "./ProductReviews";

export default function ProductDetailsUI({
  product,
  isPending,
  isError,
}) {
  const { t } = useTranslation();

 if (isPending) {
  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Grid container spacing={4} sx={{ alignItems: "center" }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Skeleton
            variant="rounded"
            animation="wave"
            sx={{ height: { xs: 250, md: 400 } }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Skeleton width="80%" height={50} animation="wave" />
          <Skeleton width="40%" height={30} animation="wave" />
          <Skeleton width="30%" height={50} animation="wave" />
          <Skeleton width="100%" height={30} animation="wave" />
          <Skeleton width="90%" height={30} animation="wave" />

          <Skeleton
            variant="rounded"
            width={150}
            height={45}
            animation="wave"
            sx={{ mt: 2 }}
          />
        </Grid>
      </Grid>
    </Container>
  );
}

  if (isError) {
    return (
      <Alert severity="error">
        {t("products.loadProductError")}
      </Alert>
    );
  }

  if (!product) {
    return (
      <Alert severity="warning">
        {t("products.notFound")}
      </Alert>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "background.default",
        py: { xs: 3, md: 6 },
      }}
    >
      <Container maxWidth="lg">
        <Grid
          container
          spacing={{ xs: 3, md: 5 }}
          sx={{ alignItems: "center" }}
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <ProductImage product={product} />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <ProductInfo product={product} />
          </Grid>
        </Grid>

        <ProductReviews
          reviews={product.reviews}
          productId={product.id}
        />
      </Container>
    </Box>
  );
}