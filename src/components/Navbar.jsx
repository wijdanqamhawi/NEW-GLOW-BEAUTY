import { useAuthStore } from "../store/useAuthStore";
import { useThemeStore } from "../store/useThemeStore";
import { useLanguageStore } from "../store/useLanguageStore";

import { useTranslation } from "react-i18next";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";

import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import LanguageIcon from "@mui/icons-material/Language";

import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const { t } = useTranslation();

  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);

  const mode = useThemeStore((state) => state.mode);
  const toggleMode = useThemeStore((state) => state.toggleMode);

  const language = useLanguageStore((state) => state.language);
  const toggleLanguage = useLanguageStore(
    (state) => state.toggleLanguage
  );

  const Logout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: "background.paper",
        color: "text.primary",
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Toolbar>
        <Typography
          variant="h6"
          component={Link}
          to="/home"
          sx={{
            textDecoration: "none",
            color: "primary.main",
            fontWeight: 700,
          }}
        >
          {t("navbar.brand")}
        </Typography>

        <Box
          sx={{
            flexGrow: 1,
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
          }}
        >
          <Button color="inherit" component={Link} to="/home">
            {t("navbar.home")}
          </Button>

          <Button color="inherit" component={Link} to="/categories">
            {t("navbar.categories")}
          </Button>

          <Button color="inherit" component={Link} to="/products">
            {t("navbar.products")}
          </Button>

          {token ? (
            <>
              <Button color="inherit" component={Link} to="/cart">
                {t("navbar.cart")}
              </Button>

              <Button color="inherit" component={Link} to="/profile">
                {t("navbar.profile")}
              </Button>

              <Button color="inherit" onClick={Logout}>
                {t("navbar.logout")}
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/login">
                {t("navbar.login")}
              </Button>

              <Button color="inherit" component={Link} to="/register">
                {t("navbar.register")}
              </Button>
            </>
          )}

          <Tooltip
            title={
              language === "en"
                ? t("navbar.switchToArabic")
                : t("navbar.switchToEnglish")
            }
            placement="bottom-end"
          >
            <Button
              onClick={toggleLanguage}
              color="primary"
              startIcon={<LanguageIcon />}
              aria-label={
                language === "en"
                  ? t("navbar.switchToArabic")
                  : t("navbar.switchToEnglish")
              }
              sx={{ ml: 1, px: 1.5 }}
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
            placement="bottom-end"
          >
            <IconButton
              onClick={toggleMode}
              color="primary"
              aria-label={
                mode === "light"
                  ? t("navbar.darkMode")
                  : t("navbar.lightMode")
              }
              sx={{ ml: 1 }}
            >
              {mode === "light" ? (
                <DarkModeIcon />
              ) : (
                <LightModeIcon />
              )}
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
}