import { Box, Typography } from "@mui/material";
import ReviewItem from "./ReviewItem";

export default function ProductReviews({ reviews }) {
  return (
    <Box sx={{ mt: 6 }}>
      <Typography
        variant="h5"
        color="text.primary"
        sx={{
          mb: 3,
          fontWeight: 700,
        }}
      >
        Customer Reviews
      </Typography>

      {Array.isArray(reviews) && reviews.length > 0 ? (
        reviews.map((review, index) => (
          <ReviewItem
            key={review.id ?? index}
            review={review}
          />
        ))
      ) : (
        <Typography color="text.secondary">
          No reviews yet.
        </Typography>
      )}
    </Box>
  );
}