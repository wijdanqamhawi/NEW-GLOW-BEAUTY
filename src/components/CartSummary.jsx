import {
  Paper,
  Typography,
  Divider,
  Box,
  Button,
} from "@mui/material";

import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function CartSummary({
  subTotal,
  totalDiscount,
  cartTotal,
}) {
  const { t } = useTranslation();

  return (
    <Paper
      elevation={2}
      sx={{
        backgroundColor: "background.paper",
        border: 1,
        borderColor: "divider",
        p: { xs: 2, md: 3 },
        alignSelf: "start",
      }}
    >
      <Typography
        variant="h5"
        color="text.primary"
        sx={{ mb: 2 }}
      >
        {t("cart.orderSummary")}
      </Typography>

      <Divider />

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1,
          mt: 3,
          mb: 2,
        }}
      >
        <Typography color="text.secondary">
          {t("cart.subTotal")}
        </Typography>

        <Typography>
          ${Number(subTotal).toFixed(2)}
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
          ${Number(totalDiscount).toFixed(2)}
        </Typography>
      </Box>

      <Divider />

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1,
          my: 3,
        }}
      >
        <Typography variant="h6">
          {t("cart.totalPrice")}
        </Typography>

        <Typography
          variant="h6"
          sx={{
            color: "primary.main",
            fontWeight: 700,
          }}
        >
          ${Number(cartTotal).toFixed(2)}
        </Typography>
      </Box>

      <Button
        component={Link}
        to="/checkout"
        fullWidth
        variant="contained"
        color="primary"
        sx={{ py: 1.5 }}
      >
        {t("cart.checkout")}
      </Button>
    </Paper>
  );
}