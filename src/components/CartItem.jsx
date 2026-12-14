import {
  Box,
  Paper,
  Typography,
  IconButton,
  Tooltip,
} from "@mui/material";

import { useTranslation } from "react-i18next";

import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";

import useUpdateQuantity from "../hooks/useUpdateQuantity";
import useRemoveItem from "../hooks/useRemoveItem";

export default function CartItem({ item }) {
  const { t } = useTranslation();

  const { mutate: updateQuantity, isPending } =
    useUpdateQuantity();

  const { mutate: removeItem, isPending: isRemoving } =
    useRemoveItem();

  const handleIncrease = () => {
    updateQuantity({
      productId: item.productId,
      count: item.count + 1,
    });
  };

  const handleDecrease = () => {
    if (item.count > 1) {
      updateQuantity({
        productId: item.productId,
        count: item.count - 1,
      });
    }
  };

  const handleRemove = () => {
    removeItem(item.productId);
  };

  return (
    <Paper
      elevation={2}
      sx={{
        backgroundColor: "background.paper",
        border: 1,
        borderColor: "divider",
        p: { xs: 2, md: 3 },
        mb: 2,
        display: "flex",
        flexDirection: { xs: "column", lg: "row" },
        justifyContent: "space-between",
        alignItems: { xs: "stretch", lg: "center" },
        flexWrap: "wrap",
        gap: 2,
      }}
    >
      <Box>
        <Typography
          variant="h6"
          color="text.primary"
          sx={{
            fontWeight: 600,
            fontSize: { xs: 16, md: 20 },
            overflowWrap: "anywhere",
          }}
        >
          {item.productName}
        </Typography>

        <Typography color="text.secondary">
          ${item.price} {t("cart.each")}
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Tooltip title={t("cart.decreaseQuantity")}>
          <span>
            <IconButton
              aria-label={t("cart.decreaseQuantity")}
              color="primary"
              onClick={handleDecrease}
              disabled={isPending || isRemoving || item.count <= 1}
            >
              <RemoveIcon />
            </IconButton>
          </span>
        </Tooltip>

        <Typography color="text.primary">
          {item.count}
        </Typography>

        <Tooltip title={t("cart.increaseQuantity")}>
          <span>
            <IconButton
              aria-label={t("cart.increaseQuantity")}
              color="primary"
              onClick={handleIncrease}
              disabled={isPending || isRemoving}
            >
              <AddIcon />
            </IconButton>
          </span>
        </Tooltip>
      </Box>

      <Typography
        sx={{
          color: "primary.main",
          fontWeight: 700,
        }}
      >
        {t("cart.total")}: ${item.totalPrice}
      </Typography>

      <Tooltip title={t("cart.removeProduct")}>
        <span>
          <IconButton
            aria-label={t("cart.removeProduct")}
            color="primary"
            onClick={handleRemove}
            disabled={isRemoving || isPending}
            sx={{
              "&:hover": {
                backgroundColor: "action.hover",
              },
            }}
          >
            <DeleteIcon />
          </IconButton>
        </span>
      </Tooltip>
    </Paper>
  );
}