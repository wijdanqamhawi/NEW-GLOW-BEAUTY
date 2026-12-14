import { useState } from "react";
import {
    Box,
    Paper,
    Typography,
    Rating,
    TextField,
    Button,
} from "@mui/material";

import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuthStore } from "../store/useAuthStore";
import useAddReview from "../hooks/useAddReview";

export default function AddReview({ productId }) {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const token = useAuthStore((state) => state.token);

    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");

    const { mutate: addReview, isPending } = useAddReview();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!token) {
            toast.error(t("products.loginRequired"));
            navigate("/login");
            return;
        }

        if (!rating || !comment.trim()) {
            return;
        }

        addReview(
            {
                productId,
                rating,
                comment: comment.trim(),
            },
            {
                onSuccess: (response) => {
                    if (response?.success === false) {
                        toast.error(t("common.error"));
                        return;
                    }

                    toast.success(t("reviews.success"));
                    setRating(0);
                    setComment("");
                },

                onError: (error) => {
                    const message = error.response?.data?.message;

                    if (message === "You can only review products you have received.") {
                        toast.error(t("reviews.notEligible"));
                    } else if (message === "You have already reviewed this product.") {
                        toast.error(t("reviews.alreadyReviewed"));
                    } else {
                        toast.error(t("common.error"));
                    }
                },
            }
        );
    };

    return (
        <Paper
            elevation={2}
            sx={{
                p: { xs: 2, md: 3 },
                mt: { xs: 3, md: 4 },
                backgroundColor: "background.paper",
                border: 1,
                borderColor: "divider",
            }}
        >
            <Typography
                variant="h6"
                color="primary.main"
                sx={{
                    mb: { xs: 2, md: 3 },
                    fontWeight: 700,
                    fontSize: { xs: 18, md: 20 },
                }}
            >
                {t("reviews.writeReview")}
            </Typography>

            <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                }}
            >
                <Typography color="text.primary">
                    {t("reviews.yourRating")}
                </Typography>

                <Rating
                    value={rating}
                    onChange={(event, newValue) =>
                        setRating(newValue ?? 0)
                    }
                    disabled={isPending}
                />

                <TextField
                    label={t("reviews.comment")}
                    placeholder={t("reviews.commentPlaceholder")}
                    multiline
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    disabled={isPending}
                    required
                    fullWidth
                />

                <Button
                    type="submit"
                    variant="contained"
                    disabled={
                        isPending || !rating || !comment.trim()
                    }
                >
                    {isPending
                        ? t("common.loading")
                        : t("reviews.submit")}
                </Button>
            </Box>
        </Paper>
    );
}