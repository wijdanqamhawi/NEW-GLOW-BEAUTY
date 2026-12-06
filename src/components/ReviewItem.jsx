import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Rating from "@mui/material/Rating";
import { useTranslation } from "react-i18next";

export default function ReviewItem({ review }) {
  const { i18n } = useTranslation();

  return (
    <Paper
      sx={{
        p: 3,
        mb: 2,
        backgroundColor: "background.paper",
      }}
    >
      <Box sx={{ mb: 1 }}>
        <Typography
          color="text.primary"
          sx={{
            fontWeight: 600,
          }}
        >
          {review.userName}
        </Typography>

        <Typography
          color="text.secondary"
          sx={{
            fontSize: 12,
          }}
        >
          {review.createdAt
            ? new Date(review.createdAt).toLocaleDateString(
                i18n.language === "ar" ? "ar-PS" : "en-US"
              )
            : ""}
        </Typography>
      </Box>

      <Rating
        value={Number(review.rating ?? 0)}
        readOnly
        sx={{ mb: 1 }}
      />

      <Typography color="text.secondary">
        {review.comment}
      </Typography>
    </Paper>
  );
}