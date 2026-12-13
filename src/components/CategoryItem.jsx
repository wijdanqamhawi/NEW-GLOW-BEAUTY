import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function CategoryItem({ category }) {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const categoryNames = {
    11: t("categories.beautyProducts"),
    20: t("categories.beautyCare"),
  };

  const categoryName =
    categoryNames[category.id] || category.name;

  const handleCategoryClick = () => {
    navigate(`/products?categoryId=${category.id}`);
  };

  return (
    <Card
      sx={{
        height: "100%",
        backgroundColor: "background.paper",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 4,
        overflow: "hidden",
        boxShadow: 2,
        transition: "transform 0.3s, box-shadow 0.3s",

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
          alt={categoryName}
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
            <Typography
              variant="h6"
              color="text.primary"
              fontWeight={600}
            >
              {categoryName}
            </Typography>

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