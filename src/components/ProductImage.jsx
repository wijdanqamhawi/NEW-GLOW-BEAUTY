import { Box, CardMedia } from "@mui/material";

export default function ProductImage({ product }) {
  return (
    <Box
      sx={{
        backgroundColor: "background.paper",
        borderRadius: "20px",
        p: { xs: 2, md: 3 },
      }}
    >
      <CardMedia
        component="img"
        image={product.image}
        alt={product.name}
        sx={{
          width: "100%",
          height: { xs: 250, sm: 320, md: 400 },
          objectFit: "contain",
        }}
      />
    </Box>
  );
}