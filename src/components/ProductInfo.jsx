import {
  Typography,
  Rating,
  Button,
  Box,
  Chip,
} from "@mui/material";

import { useTranslation } from "react-i18next";
import { useTheme } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import useAddToCart from "../hooks/useAddToCart";
import { toast, Slide } from "react-toastify";

export default function ProductInfo({ product }) {
  const { t } = useTranslation();

  const token = useAuthStore((state) => state.token);

  const navigate = useNavigate();
  const theme = useTheme();

  const price = Number(product.price);
  const finalPrice = Number(product.finalPrice ?? price);

  const hasDiscount = finalPrice < price;

  const discountPercentage = hasDiscount
    ? Math.round(((price - finalPrice) / price) * 100)
    : 0;

  const {
    mutate: addToCart,
    isPending: addToCartPending,
  } = useAddToCart();

  const toastOptions = {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    theme: theme.palette.mode,
    transition: Slide,
  };

  const handleAddToCart = () => {
    if (!token) {
      toast.error(
        t("products.loginRequired"),
        toastOptions
      );

      navigate("/login");
      return;
    }

    addToCart(product.id, {
      onSuccess: () => {
        toast.success(
          t("products.addedToCart"),
          toastOptions
        );
      },

      onError: () => {
        toast.error(
          t("products.addToCartError"),
          toastOptions
        );
      },
    });
  };

  return (
    <>
      <Typography
        variant="h4"
        color="text.primary"
        sx={{
          fontWeight: 700,
          mb: 2,
          fontSize: { xs: 24, sm: 28, md: 34 },
          overflowWrap: "anywhere",
        }}
      >
        {product.name}
      </Typography>

      <Rating
        value={Number(product.rate ?? product.rating ?? 0)}
        readOnly
        sx={{ mb: 2 }}
      />

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 3,
        }}
      >
        {hasDiscount && (
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{
              textDecoration: "line-through",
            }}
          >
            ${price.toFixed(2)}
          </Typography>
        )}

        <Typography
          variant="h5"
          color="primary.main"
          sx={{
            fontWeight: 700,
            fontSize: { xs: 24, sm: 28, md: 34 },
          }}
        >
          ${finalPrice.toFixed(2)}
        </Typography>

        {hasDiscount && (
          <Chip
            label={`-${discountPercentage}%`}
            color="primary"
            size="small"
          />
        )}
      </Box>

      <Typography
        color="text.secondary"
        sx={{
          lineHeight: 1.9,
          mb: { xs: 2, md: 3 },
          fontSize: { xs: 14, md: 16 },
          overflowWrap: "anywhere",
        }}
      >
        {product.description}
      </Typography>

      <Button
        variant="contained"
        color="primary"
        onClick={handleAddToCart}
        disabled={addToCartPending}
        sx={{
          px: { xs: 3, md: 5 },
          py: 1.5,
          width: { xs: "100%", sm: "auto" },
        }}
      >
        {addToCartPending
          ? t("products.adding")
          : t("products.addToCart")}
      </Button>
    </>
  );
}