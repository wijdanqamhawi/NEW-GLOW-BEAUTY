import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Tooltip from "@mui/material/Tooltip";

import { Link as RouterLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

import InstagramIcon from "@mui/icons-material/Instagram";
import PinterestIcon from "@mui/icons-material/Pinterest";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";

export default function Footer() {
  const { t } = useTranslation();

  const linkStyle = {
    display: "block",
    color: "text.secondary",
    fontSize: 12,
    textDecoration: "none",
    mb: 0.8,
    "&:hover": {
      color: "primary.main",
    },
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
        backgroundColor: "background.default",
        px: { xs: 3, md: 7 },
        pt: 5,
        pb: 4,
        borderTop: 1,
        borderColor: "divider",
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "1.6fr repeat(3, 1fr)",
          },
          gap: 4,
          maxWidth: 1300,
          mx: "auto",
        }}
      >
        <Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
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
                color: "text.primary",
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
              mb: 2,
            }}
          >
            {t("footer.description")}
          </Typography>

          <Box sx={{ display: "flex", gap: 1 }}>

            <Tooltip
              title={t("footer.instagram")}
              placement="top"
            >
              <IconButton
                aria-label={t("footer.instagram")}
                size="small"
                sx={socialIconStyle}
              >
                <InstagramIcon sx={{ fontSize: 17 }} />
              </IconButton>
            </Tooltip>

            <Tooltip
              title={t("footer.pinterest")}
              placement="top"
            >
              <IconButton
                aria-label={t("footer.pinterest")}
                size="small"
                sx={socialIconStyle}
              >
                <PinterestIcon sx={{ fontSize: 17 }} />
              </IconButton>
            </Tooltip>

            <Tooltip
              title={t("footer.email")}
              placement="top"
            >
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
          <Typography
            sx={{
              color: "text.primary",
              fontWeight: 600,
              fontSize: 13,
              mb: 2,
            }}
          >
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
          <Typography
            sx={{
              color: "text.primary",
              fontWeight: 600,
              fontSize: 13,
              mb: 2,
            }}
          >
            {t("footer.categories")}
          </Typography>

          <Link
            component={RouterLink}
            to="/products/category/skincare"
            sx={linkStyle}
          >
            {t("footer.skincare")}
          </Link>

          <Link
            component={RouterLink}
            to="/products/category/makeup"
            sx={linkStyle}
          >
            {t("footer.makeup")}
          </Link>

          <Link
            component={RouterLink}
            to="/products/category/haircare"
            sx={linkStyle}
          >
            {t("footer.haircare")}
          </Link>

          <Link
            component={RouterLink}
            to="/products/category/perfumes"
            sx={linkStyle}
          >
            {t("footer.perfumes")}
          </Link>

          <Link
            component={RouterLink}
            to="/products/category/body-care"
            sx={linkStyle}
          >
            {t("footer.bodyCare")}
          </Link>
        </Box>

        <Box>
          <Typography
            sx={{
              color: "text.primary",
              fontWeight: 600,
              fontSize: 13,
              mb: 2,
            }}
          >
            {t("footer.customerSupport")}
          </Typography>

          <Link
            component={RouterLink}
            to="/shipping-policy"
            sx={linkStyle}
          >
            {t("footer.shippingPolicy")}
          </Link>

          <Link
            component={RouterLink}
            to="/returns"
            sx={linkStyle}
          >
            {t("footer.returns")}
          </Link>

          <Link
            component={RouterLink}
            to="/faq"
            sx={linkStyle}
          >
            {t("footer.faq")}
          </Link>

          <Link
            component={RouterLink}
            to="/orders"
            sx={linkStyle}
          >
            {t("footer.orderStatus")}
          </Link>
        </Box>
      </Box>
    </Box>
  );
}