import {
  Card,
  CardActionArea,
  CardMedia,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function CategoryItem({ category }) {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const handleCategoryClick = () => {
    navigate(`/products?categoryId=${category.id}`);
  };

  return (
    <Card
      sx={{
        height: "100%",
        bgcolor: "background.paper",
        border: 1,
        borderColor: "divider",
        borderRadius: 4,
        boxShadow: 2,
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: 6,
        },
      }}
    >
      <CardActionArea onClick={handleCategoryClick}>
        <CardMedia
          component="img"
          image={category.image}
          alt={category.name}
          sx={{
            height: { xs: 200, md: 250 },
            objectFit: "cover",
          }}
        />

        <CardContent sx={{ p: 3 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <Box>
              <Typography variant="h6" fontWeight={600}>
                {category.name}
              </Typography>

              {category.productsCount != null && (
                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  {t("categories.productsCount", {
                    count: category.productsCount,
                  })}
                </Typography>
              )}
            </Box>

            <ArrowForwardIcon
              sx={{
                color: "primary.main",
                transform:
                  i18n.dir() === "rtl"
                    ? "rotate(180deg)"
                    : "none",
              }}
            />
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}