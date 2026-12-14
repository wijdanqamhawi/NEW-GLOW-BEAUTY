import {
  Box,
  Typography,
  IconButton,
  Link,
  Tooltip,
} from "@mui/material";

import { Link as RouterLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

import InstagramIcon from "@mui/icons-material/Instagram";
import PinterestIcon from "@mui/icons-material/Pinterest";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";

import useCategories from "../hooks/useCategories";

export default function Footer() {
  const { t } = useTranslation();
  const { data: categories = [] } = useCategories();

  const linkStyle = {
    display: "block",
    color: "text.secondary",
    fontSize: 12,
    textDecoration: "none",
    mb: 0.8,
    overflowWrap: "anywhere",
    "&:hover": {
      color: "primary.main",
    },
  };

  const titleStyle = {
    color: "text.primary",
    fontWeight: 600,
    fontSize: 13,
    mb: { xs: 1.5, md: 2 },
  };

  const socialIconStyle = {
    backgroundColor: "action.hover",
    color: "primary.main",
    "&:hover": {
      backgroundColor: "action.selected",
    },
  };

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "background.default",
        px: { xs: 2, sm: 3, md: 7 },
        pt: { xs: 3, md: 5 },
        pb: { xs: 3, md: 4 },
        borderTop: 1,
        borderColor: "divider",
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "minmax(0, 1.6fr) repeat(3, minmax(0, 1fr))",
          },
          gap: { xs: 3, md: 4 },
          maxWidth: 1300,
          mx: "auto",
          textAlign: { xs: "center", sm: "start" },
        }}
      >
        <Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: {
                xs: "center",
                sm: "flex-start",
              },
              flexWrap: "wrap",
              gap: 1,
              mb: 2,
            }}
          >
            <Box
              component="img"
              src="/images/logo.svg"
              alt={t("footer.brand")}
              sx={{
                width: 65,
                height: 45,
                objectFit: "contain",
              }}
            />

            <Typography
              sx={{
                fontFamily: "Georgia, serif",
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              {t("footer.brand")}
            </Typography>
          </Box>

          <Typography
            sx={{
              color: "text.secondary",
              fontSize: 12,
              lineHeight: 1.9,
              maxWidth: 260,
              mx: { xs: "auto", sm: 0 },
              mb: 2,
            }}
          >
            {t("footer.description")}
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: {
                xs: "center",
                sm: "flex-start",
              },
              flexWrap: "wrap",
              gap: 1,
            }}
          >
            <Tooltip title={t("footer.instagram")}>
              <IconButton
                aria-label={t("footer.instagram")}
                size="small"
                sx={socialIconStyle}
              >
                <InstagramIcon sx={{ fontSize: 17 }} />
              </IconButton>
            </Tooltip>

            <Tooltip title={t("footer.pinterest")}>
              <IconButton
                aria-label={t("footer.pinterest")}
                size="small"
                sx={socialIconStyle}
              >
                <PinterestIcon sx={{ fontSize: 17 }} />
              </IconButton>
            </Tooltip>

            <Tooltip title={t("footer.email")}>
              <IconButton
                aria-label={t("footer.email")}
                size="small"
                sx={socialIconStyle}
              >
                <EmailOutlinedIcon sx={{ fontSize: 17 }} />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        <Box>
          <Typography sx={titleStyle}>
            {t("footer.quickLinks")}
          </Typography>

          <Link component={RouterLink} to="/home" sx={linkStyle}>
            {t("footer.home")}
          </Link>

          <Link component={RouterLink} to="/categories" sx={linkStyle}>
            {t("footer.categories")}
          </Link>

          <Link component={RouterLink} to="/products" sx={linkStyle}>
            {t("footer.products")}
          </Link>

          <Link component={RouterLink} to="/about" sx={linkStyle}>
            {t("footer.about")}
          </Link>
        </Box>

        <Box>
          <Typography sx={titleStyle}>
            {t("footer.categories")}
          </Typography>

          {categories.slice(0, 5).map((category) => (
            <Link
              key={category.id}
              component={RouterLink}
              to={`/products?categoryId=${category.id}`}
              sx={linkStyle}
            >
              {category.name}
            </Link>
          ))}

          <Link
            component={RouterLink}
            to="/categories"
            sx={linkStyle}
          >
            {t("categories.allCategories")}
          </Link>
        </Box>

        <Box>
          <Typography sx={titleStyle}>
            {t("footer.customerSupport")}
          </Typography>

          <Link
            component={RouterLink}
            to="/shipping-policy"
            sx={linkStyle}
          >
            {t("footer.shippingPolicy")}
          </Link>

          <Link component={RouterLink} to="/returns" sx={linkStyle}>
            {t("footer.returns")}
          </Link>

          <Link component={RouterLink} to="/faq" sx={linkStyle}>
            {t("footer.faq")}
          </Link>

          <Link
            component={RouterLink}
            to="/profile/orders"
            sx={linkStyle}
          >
            {t("footer.orderStatus")}
          </Link>
        </Box>
      </Box>
    </Box>
  );
}