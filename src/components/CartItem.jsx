import { Box, Paper, Typography } from "@mui/material";

export default function CartItem({ item }) {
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

      <Typography>
        Quantity: {item.count}
      </Typography>

      <Typography
        sx={{
          color: "#B85C83",
          fontWeight: 700,
        }}
      >
        Total: ${item.totalPrice}
      </Typography>
    </Paper>
  );
}