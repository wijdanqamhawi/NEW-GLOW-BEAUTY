import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  Divider,
  CircularProgress,
  Alert,
  Chip,
} from "@mui/material";

import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";

export default function CheckoutUI({
  cart,
  paymentMethod,
  setPaymentMethod,
  handleCheckout,
  isPending,
  isError,
  isCartPending,
  isCartError,
}) {
  const { t } = useTranslation();

  if (isCartPending) {
    return <CircularProgress />;
  }

  if (isCartError) {
    return (
      <Alert severity="error">
        {t("cart.loadError")}
      </Alert>
    );
  }

  if (!cart?.items?.length) {
    return (
      <Box sx={{ textAlign: "center", py: { xs: 3, md: 6 } }}>
        <Typography
          variant="h5"
          sx={{
            mb: { xs: 2, md: 4 },
            fontWeight: 700,
            fontSize: { xs: 24, sm: 28, md: 34 },
          }}
        >
          {t("cart.empty")}
        </Typography>

        <Button
          component={Link}
          to="/products"
          variant="contained"
          color="primary"
        >
          {t("cart.shopNow")}
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        backgroundColor: "background.default",
        minHeight: "70vh",
        py: { xs: 3, md: 6 },
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          color="primary.main"
          sx={{
            mb: { xs: 2, md: 4 },
            fontWeight: 700,
            fontSize: { xs: 24, sm: 28, md: 34 },
          }}
        >
          {t("checkout.title")}
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              md: "repeat(2, minmax(0, 1fr))",
            },
            gap: { xs: 2, md: 4 },
            alignItems: "start",
          }}
        >
          <Paper
            elevation={2}
            sx={{
              p: { xs: 2, md: 3 },
              border: 1,
              borderColor: "divider",
              backgroundColor: "background.paper",
            }}
          >
            <Typography
              variant="h5"
              color="text.primary"
              sx={{ mb: 3 }}
            >
              {t("checkout.paymentMethod")}
            </Typography>

            <RadioGroup
              value={paymentMethod}
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
            >
              <Box
                sx={{
                  border: 1,
                  borderColor:
                    paymentMethod === "Cash"
                      ? "primary.main"
                      : "divider",
                  backgroundColor:
                    paymentMethod === "Cash"
                      ? "action.selected"
                      : "background.paper",
                  borderRadius: 3,
                  p: 2,
                  mb: 2,
                }}
              >
                <FormControlLabel
                  value="Cash"
                  disabled={isPending}
                  control={<Radio color="primary" />}
                  label={
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                      }}
                    >
                      <PaymentsOutlinedIcon color="primary" />

                      <Typography color="text.primary">
                        {t("checkout.cash")}
                      </Typography>
                    </Box>
                  }
                />
              </Box>

              <Box
                sx={{
                  border: 1,
                  borderColor:
                    paymentMethod === "Visa"
                      ? "primary.main"
                      : "divider",
                  backgroundColor:
                    paymentMethod === "Visa"
                      ? "action.selected"
                      : "background.paper",
                  borderRadius: 3,
                  p: 2,
                }}
              >
                <FormControlLabel
                  value="Visa"
                  disabled={isPending}
                  control={<Radio color="primary" />}
                  label={
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                      }}
                    >
                      <CreditCardOutlinedIcon color="primary" />

                      <Typography color="text.primary">
                        {t("checkout.visa")}
                      </Typography>
                    </Box>
                  }
                />
              </Box>
            </RadioGroup>
          </Paper>

          <Paper
            elevation={2}
            sx={{
              p: { xs: 2, md: 3 },
              border: 1,
              borderColor: "divider",
              backgroundColor: "background.paper",
            }}
          >
            <Typography
              variant="h5"
              color="text.primary"
              sx={{ mb: 3 }}
            >
              {t("cart.orderSummary")}
            </Typography>

            {cart.items.map((item) => (
              <Box
                key={item.productId}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 2,
                  mb: 3,
                }}
              >
                <Box
                  component="img"
                  src={item.productImage}
                  alt={item.productName}
                  sx={{
                    width: 65,
                    height: 65,
                    objectFit: "contain",
                    borderRadius: 2,
                  }}
                />

                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    color="text.primary"
                    sx={{ overflowWrap: "anywhere" }}
                  >
                    {item.productName} × {item.count}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: 1,
                      mt: 1,
                    }}
                  >
                    {item.discount > 0 && (
                      <Typography
                        color="text.secondary"
                        sx={{ textDecoration: "line-through" }}
                      >
                        ${Number(item.price).toFixed(2)}
                      </Typography>
                    )}

                    <Typography color="primary.main">
                      ${Number(item.finalPrice ?? item.price).toFixed(2)}
                    </Typography>

                    {item.discount > 0 && (
                      <Chip
                        label={`-${item.discount}%`}
                        color="primary"
                        size="small"
                      />
                    )}
                  </Box>
                </Box>

                <Typography
                  color="text.primary"
                  sx={{ fontWeight: 600 }}
                >
                  ${Number(item.totalPrice).toFixed(2)}
                </Typography>
              </Box>
            ))}

            <Divider sx={{ my: 3 }} />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 1,
                mb: 2,
              }}
            >
              <Typography color="text.secondary">
                {t("cart.subTotal")}
              </Typography>

              <Typography>
                ${Number(cart.subTotal ?? 0).toFixed(2)}
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 1,
                mb: 2,
              }}
            >
              <Typography color="success.main">
                {t("cart.totalDiscount")}
              </Typography>

              <Typography color="success.main">
                ${Number(cart.totalDiscount ?? 0).toFixed(2)}
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 1,
                mb: 3,
              }}
            >
              <Typography variant="h6" color="text.primary">
                {t("cart.totalPrice")}
              </Typography>

              <Typography
                variant="h6"
                color="primary.main"
                sx={{ fontWeight: 700 }}
              >
                ${Number(cart.cartTotal ?? 0).toFixed(2)}
              </Typography>
            </Box>

            {isError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {t("common.error")}
              </Alert>
            )}

            <Button
              fullWidth
              variant="contained"
              color="primary"
              onClick={handleCheckout}
              disabled={isPending}
              sx={{ py: 1.5 }}
            >
              {isPending
                ? t("common.loading")
                : t("checkout.placeOrder")}
            </Button>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}