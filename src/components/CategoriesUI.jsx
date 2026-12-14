import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";

import CategoryItem from "./CategoryItem";

export default function CategoriesUI({ categories = [] }) {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
       py: { xs: 2, md: 4 },
px: { xs: 0, md: 2 },
        maxWidth: 1400,
        mx: "auto",
      }}
    >
      <Typography
        variant="h4"
        color="primary.main"
       sx={{
  mb: { xs: 2, md: 4 },
  textAlign: "center",
  fontWeight: 700,
  fontSize: { xs: 24, sm: 28, md: 34 },
}}
      >
        {t("categories.title")}
      </Typography>

      {categories.length === 0 ? (
        <Typography
          color="text.secondary"
          sx={{ textAlign: "center" }}
        >
          {t("categories.empty")}
        </Typography>
      ) : (
        <Grid
          container
         spacing={{ xs: 2, md: 3 }}
          sx={{ justifyContent: "center" }}
        >
          {categories.map((category) => (
            <Grid
              key={category.id}
            size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
            >
              <CategoryItem category={category} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}