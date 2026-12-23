import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { useThemeStore } from "../store/useThemeStore";
import { useLanguageStore } from "../store/useLanguageStore";
import { useTranslation } from "react-i18next";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Tooltip,
  Drawer,
  Divider,
  Badge,
} from "@mui/material";

import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import LanguageIcon from "@mui/icons-material/Language";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import useCart from "../hooks/useCart";

import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const [open, setOpen] = useState(false);

  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const { data: cart } = useCart();

  const cartCount = (cart?.items ?? []).reduce(
    (total, item) => total + item.count,
    0
  );

  const mode = useThemeStore((state) => state.mode);
  const toggleMode = useThemeStore((state) => state.toggleMode);

  const language = useLanguageStore((state) => state.language);
  const toggleLanguage = useLanguageStore(
    (state) => state.toggleLanguage
  );

  const Logout = () => {
    logout();
    setOpen(false);
    navigate("/login", { replace: true });
  };

  const links = [
    { path: "/home", label: "navbar.home" },
    { path: "/categories", label: "navbar.categories" },
    { path: "/products", label: "navbar.products" },
  ];

  if (token) {
    links.push(
      { path: "/profile", label: "navbar.profile" }
    );
  } else {
    links.push(
      { path: "/login", label: "navbar.login" },
      { path: "/register", label: "navbar.register" }
    );
  }

  return (
    <AppBar
      position="static"
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Toolbar sx={{ gap: 1 }}>
        <Typography
          variant="h6"
          component={Link}
          to="/home"
          sx={{
            textDecoration: "none",
            color: "primary.main",
            fontWeight: 700,
            flexGrow: 1,
          }}
        >
          {t("navbar.brand")}
        </Typography>

        <Box
          sx={{
            display: { xs: "none", lg: "flex" },
            alignItems: "center",
          }}
        >
          {links.map((link) => (
            <Button
              key={link.path}
              color="inherit"
              component={Link}
              to={link.path}
            >
              {t(link.label)}
            </Button>
          ))}

          {token && (
            <Button color="inherit" onClick={Logout}>
              {t("navbar.logout")}
            </Button>
          )}
        </Box>
        {token && (
          <Tooltip title={t("navbar.cart")}>
            <IconButton
              component={Link}
              to="/cart"
              color="primary"
              aria-label={`${t("navbar.cart")} (${cartCount})`}
            >
              <Badge
                badgeContent={cartCount}
                color="primary"
                showZero
              >
                <ShoppingCartOutlinedIcon />
              </Badge>
            </IconButton>
          </Tooltip>
        )}

        <Tooltip
          title={
            language === "en"
              ? t("navbar.switchToArabic")
              : t("navbar.switchToEnglish")
          }
        >
          <Button
            onClick={toggleLanguage}
            color="primary"
            startIcon={<LanguageIcon />}
            sx={{ minWidth: "auto", px: 1 }}
            aria-label={
              language === "en"
                ? t("navbar.switchToArabic")
                : t("navbar.switchToEnglish")
            }
          >
            {language === "en" ? "EN" : "AR"}
          </Button>
        </Tooltip>


        <Tooltip
          title={
            mode === "light"
              ? t("navbar.darkMode")
              : t("navbar.lightMode")
          }
        >
          <IconButton
            onClick={toggleMode}
            color="primary"
            aria-label={
              mode === "light"
                ? t("navbar.darkMode")
                : t("navbar.lightMode")
            }
          >
            {mode === "light" ? (
              <DarkModeIcon />
            ) : (
              <LightModeIcon />
            )}
          </IconButton>
        </Tooltip>


        <IconButton
          color="primary"
          onClick={() => setOpen(true)}
          aria-label={language === "ar" ? "فتح القائمة" : "Open menu"}
          sx={{ display: { xs: "flex", lg: "none" } }}
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>

      <Drawer
        anchor={i18n.dir() === "rtl" ? "left" : "right"}
        open={open}
        onClose={() => setOpen(false)}
      >
        <Box
          sx={{
            width: 260,
            maxWidth: "85vw",
            p: 2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography
              variant="h6"
              color="primary.main"
              fontWeight={700}
            >
              {t("navbar.brand")}
            </Typography>

            <IconButton
              onClick={() => setOpen(false)}
              aria-label={language === "ar" ? "إغلاق القائمة" : "Close menu"}
            >
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider sx={{ mb: 2 }} />

          {links.map((link) => (
            <Button
              key={link.path}
              component={Link}
              to={link.path}
              onClick={() => setOpen(false)}
              color="inherit"
              fullWidth
              sx={{
                justifyContent: "flex-start",
                py: 1.5,
              }}
            >
              {t(link.label)}
            </Button>
          ))}

          {token && (
            <Button
              onClick={Logout}
              color="primary"
              fullWidth
              sx={{
                justifyContent: "flex-start",
                py: 1.5,
              }}
            >
              {t("navbar.logout")}
            </Button>
          )}
        </Box>
      </Drawer>
    </AppBar>
  );
}