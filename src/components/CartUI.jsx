import {
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
} from "@mui/material";

import { Link } from "react-router-dom";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import useClearCart from "../hooks/useClearCart";

export default function CartUI({
  token,
  data,
  isPending,
  isError,
  error,
}) {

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
          backgroundColor: "#FFF7FA",
        }}
      >
        <Typography variant="h5" sx={{ mb: 3 }}>
          Please login to view your cart
        </Typography>

        <Button
          component={Link}
          to="/login"
          variant="contained"
          sx={{
            backgroundColor: "#B85C83",
            borderRadius: "30px",
            px: 5,
            "&:hover": {
              backgroundColor: "#9D456B",
            },
          }}
        >
          Login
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
        Failed to load cart items: {error?.message}
      </Alert>
    );
  }

  if (data?.items?.length === 0) {
    return (
      <Box
        sx={{
          textAlign: "center",
          py: 10,
          backgroundColor: "#FFF7FA",
        }}
      >
        <Typography variant="h5" sx={{ mb: 3 }}>
          Your cart is empty
        </Typography>

        <Button
          component={Link}
          to="/products"
          variant="contained"
          sx={{
            backgroundColor: "#B85C83",
            borderRadius: "30px",
            px: 5,
            "&:hover": {
              backgroundColor: "#9D456B",
            },
          }}
        >
          Shop Now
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
        backgroundColor: "#FFF7FA",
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
            sx={{ color: "#30212A" }}
          >
            Shopping Cart
          </Typography>

          <Button
            variant="outlined"
            onClick={handleClearCart}
            disabled={isClearing}
            sx={{
              color: "#B85C83",
              borderColor: "#B85C83",
              borderRadius: "30px",
              "&:hover": {
                borderColor: "#9D456B",
                backgroundColor: "#FCE4EC",
              },
            }}
          >
            {isClearing ? "Clearing..." : "Clear Cart"}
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