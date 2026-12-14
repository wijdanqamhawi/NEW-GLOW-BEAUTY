import {
  Paper,
  Typography,
  Divider,
  Box,
  Button,
} from "@mui/material";

import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function CartSummary({ cartTotal }) {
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
          ${cartTotal}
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