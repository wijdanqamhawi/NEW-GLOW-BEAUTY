import {
  Paper,
  Typography,
  Divider,
  Box,
  CircularProgress,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";

import { useTranslation } from "react-i18next";
import useProfile from "../../hooks/useProfile";

export default function ProfileOrders() {
  const { t, i18n } = useTranslation();

  const { data, isPending, isError } = useProfile();

  const orders = data?.orders ?? [];

  if (isPending) {
    return (
      <Box sx={{ textAlign: "center", py: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError || !data) {
    return <Alert severity="error">{t("common.error")}</Alert>;
  }

  return (
    <Paper
      elevation={2}
      sx={{
        p: { xs: 2, md: 4 },
        border: 1,
        borderColor: "divider",
        backgroundColor: "background.paper",
      }}
    >
      <Typography
        variant="h5"
        color="primary.main"
        sx={{ mb: 3, fontWeight: 700 }}
      >
        {t("profile.myOrders")}
      </Typography>

      <Divider sx={{ mb: 3 }} />

      {orders.length === 0 ? (
        <Alert severity="info">
          {t("orders.empty")}
        </Alert>
      ) : (
        <TableContainer sx={{ width: "100%", overflowX: "auto" }}>
          <Table  sx={{ minWidth: 600 }}>
            <TableHead>
              <TableRow>
                <TableCell>{t("orders.orderId")}</TableCell>
                <TableCell>{t("orders.date")}</TableCell>
                <TableCell>{t("orders.total")}</TableCell>
                <TableCell>{t("orders.paymentStatus")}</TableCell>
                <TableCell>{t("orders.status")}</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id} hover>
                  <TableCell>#{order.id}</TableCell>

                  <TableCell>
                    {new Date(order.orderDate).toLocaleDateString(
                      i18n.language === "ar" ? "ar-PS" : "en-US"
                    )}
                  </TableCell>

                  <TableCell>
                    ${Number(order.amountPaid).toFixed(2)}
                  </TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={
                        order.paymentStatus === "paid"
                          ? t("orders.paid")
                          : order.paymentStatus === "unpaid"
                          ? t("orders.unpaid")
                          : t("orders.unknown")
                      }
                      color={
                        order.paymentStatus === "paid"
                          ? "success"
                          : order.paymentStatus === "unpaid"
                          ? "warning"
                          : "default"
                      }
                    />
                  </TableCell>

                  <TableCell>
                    <Chip
                      size="small"
                      label={
                        order.status === "Active"
                          ? t("orders.active")
                          : order.status ?? t("orders.unknown")
                      }
                      color="primary"
                      variant="outlined"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Paper>
  );
}