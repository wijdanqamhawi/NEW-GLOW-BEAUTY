import { Box, Typography, Button } from "@mui/material";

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

        <Button
          variant="outlined"
          onClick={() =>
            navigate(
              categoryId != null
                ? `/products?categoryId=${categoryId}`
                : "/products"
            )
          }
        >
          {t("home.viewAll")}
        </Button>
      </Box>

      <Box
        sx={{
          display: "flex",
          gap: 2,
          overflowX: "auto",
          pb: 2,
          scrollbarWidth: "thin",
scrollbarColor: "#B85C83 transparent",
        }}
      >
        {products.map((product) => (
          <Box
            key={product.id}
            sx={{
              flexShrink: 0,
              width: {
                xs: "75%",
                sm: "calc((100% - 16px) / 2)",
                md: "calc((100% - 32px) / 3)",
                lg: "calc((100% - 64px) / 5)",
              },
            }}
          >
            <ProductCard product={product} />
          </Box>
        ))}
      </Box>
    </Box>
  );
}