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
    <Box sx={{ my: { xs: 3, md: 5 } }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: { xs: 2, md: 3 },
        }}
      >
        <Typography
          variant="h4"
          color="primary.main"
          sx={{
            fontWeight: 700,
            fontSize: { xs: 22, sm: 28, md: 34 },
          }}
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

      <Grid container spacing={{ xs: 2, md: 3 }}>
        {products.map((product) => (
          <Grid
            key={product.id}
            size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
          >
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}