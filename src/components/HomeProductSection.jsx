import { Box, Grid, Typography, Button } from "@mui/material";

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

  if (products.length === 0) {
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
        {products.map((product) => (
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