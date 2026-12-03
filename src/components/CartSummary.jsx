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
        backgroundColor: "background.paper",
        border: 1,
        borderColor: "divider",
        p: 3,
        alignSelf: "start",
      }}
    >
      <Typography
        variant="h5"
        color="text.primary"
        sx={{ mb: 2 }}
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
            color: "primary.main",
            fontWeight: 700,
          }}
        >
          ${cartTotal}
        </Typography>
      </Box>

      <Button
        fullWidth
        variant="contained"
        color="primary"
        sx={{ py: 1.5 }}
      >
        Checkout
      </Button>
    </Paper>
  );
}