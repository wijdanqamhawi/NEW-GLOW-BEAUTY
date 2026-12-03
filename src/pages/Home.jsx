import { Box, Typography, Alert } from "@mui/material";
import { useAuthStore } from "../store/useAuthStore";
import Categories from "../components/Categories";
import Products from "../components/Products";

function Home() {
  const token = useAuthStore((state) => state.token);

  return (
    <Box
      sx={{
        minHeight: "calc(100vh - 72px)",
        backgroundColor: "background.default",
        p: 5,
      }}
    >
      {token ? (
        <Alert severity="success">
          Welcome Back!
        </Alert>
      ) : null}

      <Typography
        variant="h4"
        color="text.primary"
        sx={{
          fontWeight: 700,
        }}
      >
        Welcome to Glow & Beauty
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mt: 2 }}
      >
        Discover your favorite beauty products.
      </Typography>

      <Categories />
      <Products />
    </Box>
  );
}

export default Home;