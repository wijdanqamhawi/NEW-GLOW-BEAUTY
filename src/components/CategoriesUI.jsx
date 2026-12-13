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
        p: { xs: 2, md: 4 },
        backgroundColor: "background.default",
        color: "text.primary",
      }}
    >
      <Typography
        variant="h4"
        color="primary.main"
        sx={{
          mb: 4,
          textAlign: "center",
          fontWeight: 600,
        }}
      >
        {t("categories.title")}
      </Typography>

      {categories.length === 0 ? (
        <Typography
          color="text.secondary"
          textAlign="center"
        >
          {t("categories.empty")}
        </Typography>
      ) : (
        <Grid
          container
          spacing={3}
          justifyContent="center"
        >
          {categories.map((category) => (
            <Grid
              key={category.id}
              size={{ xs: 12, sm: 6, md: 4 }}
            >
              <CategoryItem category={category} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}