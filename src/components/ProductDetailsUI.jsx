import {
  Box,
  Container,
  Grid,
  CircularProgress,
  Alert,
} from "@mui/material";

import ProductImage from "./ProductImage";
import ProductInfo from "./ProductInfo";
import ProductReviews from "./ProductReviews";

export default function ProductDetailsUI({
  product,
  isPending,
  isError,
  error,
}) {
  if (isPending) {
    return <CircularProgress />;
  }

  if (isError) {
    return (
      <Alert severity="error">
        Failed to load product: {error.message}
      </Alert>
    );
  }

  if (!product) {
    return (
      <Alert severity="warning">
        Product not found.
      </Alert>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "background.default",
        py: 6,
      }}
    >
      <Container maxWidth="lg">
        <Grid
          container
          spacing={5}
          sx={{ alignItems: "center" }}
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <ProductImage product={product} />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <ProductInfo product={product} />
          </Grid>
        </Grid>

        <ProductReviews reviews={product.reviews} />
      </Container>
    </Box>
  );
}