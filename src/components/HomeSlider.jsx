import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  IconButton,
} from "@mui/material";

import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

function HomeSlider({ banners = [] }) {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language === "ar";

  const slides = banners;

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  if (slides.length === 0) return null;

  const slide = slides[index % slides.length];

  const handleBannerClick = () => {
    if (
      slide.linkType === "Category" &&
      slide.linkValue != null
    ) {
      navigate(`/products?categoryId=${slide.linkValue}`);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: "center",
        bgcolor: "background.paper",
        borderRadius: 4,
        p: { xs: 2, sm: 3, md: 6 },
        gap: { xs: 3, md: 5 },
        mb: { xs: 3, md: 5 },
        minHeight: { xs: "auto", md: 460 },
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      <Box sx={{ flex: 1, width: "100%", minWidth: 0 }}>
        <Typography
          sx={{
            display: "inline-block",
            bgcolor: "#FCE4EC",
            color: "#8A3F64",
            borderRadius: 5,
            px: 2,
            py: 0.7,
            fontSize: 12,
            fontWeight: 600,
            mb: 3,
          }}
        >
          {t("home.collection")}
        </Typography>

        <Typography
          component="h1"
          sx={{
            fontSize: { xs: 30, sm: 44, md: 64 },
            fontWeight: 700,
            lineHeight: 1.1,
            color: "text.primary",
          }}
        >
          {t("home.heroTitle")}
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: 30, sm: 44, md: 64 },
            fontWeight: 500,
            fontStyle: "italic",
            lineHeight: 1.2,
            color: "primary.main",
          }}
        >
          {t("home.heroHighlight")}
        </Typography>

        <Typography
          color="text.secondary"
          sx={{
            mt: { xs: 2, md: 3 },
            mb: { xs: 3, md: 4 },
            maxWidth: 420,
            lineHeight: 1.9,
            fontSize: { xs: 14, md: 16 },
          }}
        >
          {t("home.heroDescription")}
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Button
            variant="contained"
            onClick={() => navigate("/products")}
            sx={{ px: 4, py: 1.3 }}
          >
            {t("cart.shopNow")}
          </Button>

          <Button
            variant="outlined"
            onClick={() => navigate("/categories")}
            sx={{ px: 3, py: 1.3 }}
          >
            {t("home.exploreCategories")}
          </Button>
        </Box>
      </Box>

      <Box
        sx={{
          position: "relative",
          width: { xs: "100%", md: "50%" },
          height: { xs: 260, sm: 350, md: 430 },
          borderRadius: 4,
          overflow: "hidden",
          background:
            "linear-gradient(135deg, #FFF9F7, #F5DCE8)",
        }}
      >
        <Box
          component="img"
          src={slide.image}
          alt={slide.title}
          onClick={handleBannerClick}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            cursor: "pointer",
            p: { xs: 2, md: 4 },
            boxSizing: "border-box",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            bottom: { xs: 8, md: 16 },
            left: { xs: 8, md: 16 },
            right: { xs: 8, md: 16 },
            bgcolor: "background.paper",
            borderRadius: 3,
            p: { xs: 1.5, md: 2 },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography
              fontWeight={600}
              sx={{
                fontSize: { xs: 14, md: 16 },
                overflowWrap: "anywhere",
              }}
            >
              {slide.title}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                fontSize: { xs: 12, md: 14 },
                overflowWrap: "anywhere",
              }}
            >
              {slide.subtitle}
            </Typography>
          </Box>

          <IconButton
            color="primary"
            aria-label={t("cart.shopNow")}
            onClick={handleBannerClick}
          >
            {isArabic ? (
              <ArrowBackIosNewIcon />
            ) : (
              <ArrowForwardIosIcon />
            )}
          </IconButton>
        </Box>

        <IconButton
          aria-label={t("products.previous")}
          onClick={() =>
            setIndex(
              (index - 1 + slides.length) % slides.length
            )
          }
          sx={{
            position: "absolute",
            top: "45%",
            insetInlineStart: 8,
            color: "#8A3F64",
          }}
        >
          {isArabic ? (
            <ArrowForwardIosIcon />
          ) : (
            <ArrowBackIosNewIcon />
          )}
        </IconButton>

        <IconButton
          aria-label={t("products.next")}
          onClick={() =>
            setIndex((index + 1) % slides.length)
          }
          sx={{
            position: "absolute",
            top: "45%",
            insetInlineEnd: 8,
            color: "#8A3F64",
          }}
        >
          {isArabic ? (
            <ArrowBackIosNewIcon />
          ) : (
            <ArrowForwardIosIcon />
          )}
        </IconButton>
      </Box>
    </Box>
  );
}

export default HomeSlider;