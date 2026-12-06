import {
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
} from "@mui/material";

import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import useClearCart from "../hooks/useClearCart";

export default function CartUI({
  token,
  data,
  isPending,
  isError,
}) {
  const { t } = useTranslation();

  const { mutate: clearCart, isPending: isClearing } =
    useClearCart();

  const handleClearCart = () => {
    clearCart();
  };

  if (!token) {
    return (
      <Box
        sx={{
          textAlign: "center",
          py: 10,
          backgroundColor: "background.default",
        }}
      >
        <Typography variant="h5" sx={{ mb: 3 }}>
          {t("cart.loginRequired")}
        </Typography>

        <Button
          component={Link}
          to="/login"
          variant="contained"
          color="primary"
          sx={{ px: 5 }}
        >
          {t("cart.login")}
        </Button>
      </Box>
    );
  }

  if (isPending) {
    return <CircularProgress />;
  }

  if (isError) {
    return (
      <Alert severity="error">
        {t("cart.loadError")}
      </Alert>
    );
  }

  if (data?.items?.length === 0) {
    return (
      <Box
        sx={{
          textAlign: "center",
          py: 10,
          backgroundColor: "background.default",
        }}
      >
        <Typography variant="h5" sx={{ mb: 3 }}>
          {t("cart.empty")}
        </Typography>

        <Button
          component={Link}
          to="/products"
          variant="contained"
          color="primary"
          sx={{ px: 5 }}
        >
          {t("cart.shopNow")}
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          md: "2fr 1fr",
        },
        gap: 4,
        p: 4,
        minHeight: "60vh",
        backgroundColor: "background.default",
      }}
    >
      <Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography
            variant="h4"
            color="text.primary"
          >
            {t("cart.title")}
          </Typography>

          <Button
            variant="outlined"
            color="primary"
            onClick={handleClearCart}
            disabled={isClearing}
            sx={{
              "&:hover": {
                borderColor: "primary.dark",
                backgroundColor: "action.hover",
              },
            }}
          >
            {isClearing
              ? t("cart.clearing")
              : t("cart.clearCart")}
          </Button>
        </Box>

        {data?.items?.map((item) => (
          <CartItem
            key={item.productId}
            item={item}
          />
        ))}
      </Box>

      <CartSummary cartTotal={data?.cartTotal ?? 0} />
    </Box>
  );
}