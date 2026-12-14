import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import ProductCard from "./ProductCard";

export default function HomeProductSection({
  title,
  products = [],
  categoryId,
}) {
  const navigate = useNavigate();
  const { t } = useTranslation();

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
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography
          variant="h4"
          color="primary.main"
          sx={{ fontWeight: 700 }}
        >
          {title}
        </Typography>

        {categoryId != null && (
          <Button
            variant="outlined"
            onClick={() =>
              navigate(`/products?categoryId=${categoryId}`)
            }
          >
            {t("home.viewAll")}
          </Button>
        )}
      </Box>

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