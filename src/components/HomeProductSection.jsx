import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import ProductCard from "./ProductCard";

export default function HomeProductSection({
  title,
  products = [],
}) {
  const beautyProducts = products.filter(
    (product) =>
      product.categoryId === 11 ||
      product.categoryId === 20
  );

  if (beautyProducts.length === 0) {
    return null;
  }

  return (
    <Box sx={{ my: 5 }}>
      <Typography
        variant="h4"
        color="primary.main"
        sx={{
          mb: 3,
          fontWeight: 700,
        }}
      >
        {title}
      </Typography>

      <Grid container spacing={3}>
        {beautyProducts.map((product) => (
          <Grid
            key={product.id}
            size={{ xs: 12, sm: 6, md: 3 }}
          >
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}