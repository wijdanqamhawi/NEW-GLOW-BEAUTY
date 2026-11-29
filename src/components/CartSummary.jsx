import {
  Paper,
  Typography,
  Divider,
  Box,
  Button,
} from "@mui/material";

export default function CartSummary({ cartTotal }) {
  return (
    <Paper
      elevation={2}
      sx={{
        backgroundColor: "white",
        borderRadius: "18px",
        border: "1px solid #F0DCE5",
        p: 3,
        alignSelf: "start",
      }}
    >
      <Typography
        variant="h5"
        sx={{ mb: 2, color: "#30212A" }}
      >
        Order Summary
      </Typography>

      <Divider />

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          my: 3,
        }}
      >
        <Typography variant="h6">
          Total Price
        </Typography>

        <Typography
          variant="h6"
          sx={{
            color: "#B85C83",
            fontWeight: 700,
          }}
        >
          ${cartTotal}
        </Typography>
      </Box>

      <Button
        fullWidth
        variant="contained"
        sx={{
          backgroundColor: "#B85C83",
          borderRadius: "30px",
          py: 1.5,
          "&:hover": {
            backgroundColor: "#9D456B",
          },
        }}
      >
        Checkout
      </Button>
    </Paper>
  );
}