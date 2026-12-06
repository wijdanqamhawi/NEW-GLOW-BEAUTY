import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import { useTranslation } from "react-i18next";

import useProducts from "../hooks/useProducts";
import ProductCard from "./ProductCard";

export default function Products() {
  const { t } = useTranslation();

  const { data, isPending, isError } = useProducts();

  if (isPending) {
    return <CircularProgress />;
  }

  if (isError) {
    return (
      <Alert severity="error">
        {t("products.loadError")}
      </Alert>
    );
  }

  return (
    <Box
      sx={{
        p: 4,
        backgroundColor: "background.default",
      }}
    >
      <Typography
        variant="h4"
        color="primary.main"
        sx={{ mb: 3 }}
      >
        {t("products.ourProducts")}
      </Typography>

      <Grid container spacing={3}>
        {data.map((product) => (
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