import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useTranslation } from "react-i18next";

import CategoryItem from "./CategoryItem";

export default function CategoriesUI({ categories }) {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        p: 4,
        backgroundColor: "background.default",
        color: "text.primary",
      }}
    >
      <Typography variant="h4" sx={{ mb: 3 }}>
        {t("categories.title")}
      </Typography>

      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
        {categories.map((category) => (
          <CategoryItem
            key={category.id}
            category={category}
          />
        ))}
      </Box>
    </Box>
  );
}