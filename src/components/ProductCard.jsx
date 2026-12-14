import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Rating from "@mui/material/Rating";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const price = Number(product.price);
  const discount = Number(product.discount ?? 0);
  const finalPrice = Number(product.finalPrice ?? price);

  const hasDiscount = discount > 0;

  return (
    <Card
      sx={{
        backgroundColor: "background.default",
        height: "100%",
        position: "relative",
      }}
    >
      <CardActionArea
        component={Link}
        to={`/products/${product.id}`}
      >
        {hasDiscount && (
          <Chip
            label={`-${discount}%`}
            color="primary"
            size="small"
            sx={{
              position: "absolute",
              top: 10,
              insetInlineEnd: 10,
              fontWeight: 700,
            }}
          />
        )}

        <CardMedia
          component="img"
          image={product.image}
          alt={product.name}
          sx={{
            height: { xs: 180, sm: 200, md: 220 },
            objectFit: "contain",
          }}
        />

        <CardContent>
          <Typography
            variant="h6"
            color="text.primary"
            sx={{
              fontSize: { xs: 16, md: 20 },
              overflowWrap: "anywhere",
            }}
          >
            {product.name}
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 1,
            }}
          >
            <Rating
              value={Number(product.rate ?? product.rating ?? 0)}
              precision={0.5}
              readOnly
            />

            {product.reviewsCount != null && (
              <Typography variant="body2" color="text.secondary">
                ({product.reviewsCount})
              </Typography>
            )}
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: { xs: 1, md: 2 },
              mt: 1,
            }}
          >

            {hasDiscount && (
              <Typography
                color="text.secondary"
                sx={{
                  textDecoration: "line-through",
                }}
              >
                ${price.toFixed(2)}
              </Typography>
            )}

            <Typography
              variant="h6"
              color="primary.main"
              fontWeight={600}
            >
              ${finalPrice.toFixed(2)}
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}