import {
  Box,
  Paper,
  Typography,
  IconButton,
  Tooltip,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";

import useUpdateQuantity from "../hooks/useUpdateQuantity";
import useRemoveItem from "../hooks/useRemoveItem";

export default function CartItem({ item }) {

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
        p: 3,
        mb: 2,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Box>
        <Typography
          variant="h6"
          color="text.primary"
          sx={{ fontWeight: 600 }}
        >
          {item.productName}
        </Typography>

        <Typography color="text.secondary">
          ${item.price} each
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Tooltip title="Decrease quantity" arrow>
          <span>
            <IconButton
              aria-label="Decrease quantity"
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

        <Tooltip title="Increase quantity" arrow>
          <span>
            <IconButton
              aria-label="Increase quantity"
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
        Total: ${item.totalPrice}
      </Typography>

      <Tooltip title="Remove product" arrow>
        <span>
          <IconButton
            aria-label="Remove item"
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