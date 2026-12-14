import {
  Box,
  Container,
  Grid,
  CircularProgress,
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
    return <CircularProgress />;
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