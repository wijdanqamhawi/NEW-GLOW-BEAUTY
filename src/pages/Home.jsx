import { Box, Typography, Alert } from "@mui/material";
import { useAuthStore } from "../store/useAuthStore";
import { useTranslation } from "react-i18next";

import Categories from "../components/Categories";
import Products from "../components/Products";

function Home() {
  const token = useAuthStore((state) => state.token);

  const { t } = useTranslation();

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 72px)",
        backgroundColor: "background.default",
        p: 5,
      }}
    >
      {token ? (
        <Alert severity="success">
          {t("home.welcomeBack")}
        </Alert>
      ) : null}

      <Typography
        variant="h4"
        color="text.primary"
        sx={{
          fontWeight: 700,
        }}
      >
        {t("home.title")}
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mt: 2 }}
      >
        {t("home.subtitle")}
      </Typography>

      <Categories />
      <Products />
    </Box>
  );
}

export default Home;