import { Box, Paper, Typography, IconButton } from "@mui/material";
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
        backgroundColor: "white",
        borderRadius: "18px",
        border: "1px solid #F0DCE5",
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
          sx={{
            color: "#30212A",
            fontWeight: 600,
          }}
        >
          {item.productName}
        </Typography>

        <Typography>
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
        <IconButton
          aria-label="Decrease quantity"
          onClick={handleDecrease}
          disabled={isPending || isRemoving || item.count <= 1}
          sx={{ color: "#B85C83" }}
        >
          <RemoveIcon />
        </IconButton>

        <Typography>
          {item.count}
        </Typography>

        <IconButton
          aria-label="Increase quantity"
          onClick={handleIncrease}
          disabled={isPending || isRemoving}
          sx={{ color: "#B85C83" }}
        >
          <AddIcon />
        </IconButton>
      </Box>

      <Typography
        sx={{
          color: "#B85C83",
          fontWeight: 700,
        }}
      >
        Total: ${item.totalPrice}
      </Typography>

      <IconButton
        aria-label="Remove item"
        onClick={handleRemove}
        disabled={isRemoving || isPending}
        sx={{
          color: "#B85C83",
          "&:hover": {
            backgroundColor: "#FCE4EC",
          },
        }}
      >
        <DeleteIcon />
      </IconButton>

    </Paper>
  );
}