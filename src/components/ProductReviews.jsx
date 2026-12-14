import { Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import ReviewItem from "./ReviewItem";
import AddReview from "./AddReview";

export default function ProductReviews({ reviews, productId }) {
  const { t } = useTranslation();

  return (
 <Box sx={{ mt: { xs: 3, md: 6 } }}>
      <Typography
        variant="h5"
        color="text.primary"
       sx={{
  mb: { xs: 2, md: 3 },
  fontWeight: 700,
  fontSize: { xs: 20, md: 24 },
}}
      >
        {t("reviews.title")}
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
          {t("reviews.empty")}
        </Typography>
      )}

      <AddReview productId={productId} />
    </Box>
  );
}