import {
  Typography,
  Rating,
  Button,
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
        }}
      >
        {product.name}
      </Typography>

      <Rating
        value={Number(product.rate ?? product.rating ?? 0)}
        readOnly
        sx={{ mb: 2 }}
      />

      <Typography
        variant="h5"
        color="primary.main"
        sx={{
          fontWeight: 700,
          mb: 3,
        }}
      >
        ${product.price}
      </Typography>

      <Typography
        color="text.secondary"
        sx={{
          lineHeight: 1.9,
          mb: 3,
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
          px: 5,
          py: 1.5,
        }}
      >
        {addToCartPending
          ? t("products.adding")
          : t("products.addToCart")}
      </Button>
    </>
  );
}