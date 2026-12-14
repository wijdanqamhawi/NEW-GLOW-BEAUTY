import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    MenuItem,
    Alert,
} from "@mui/material";

import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import { useTranslation } from "react-i18next";

export default function ProductFilters({
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    rate,
    setRate,
    filterError,
    setFilterError,
    handleApplyFilters,
    handleClearFilters,
}) {
    const { t } = useTranslation();

    return (
        <Paper
            component="form"
            onSubmit={handleApplyFilters}
            noValidate
            elevation={0}
            sx={{
                p: { xs: 2, md: 3 },
                mb: { xs: 3, md: 4 },
                border: 1,
                borderColor: "divider",
            }}
        >
            <Typography
                variant="h6"
                color="primary.main"
                sx={{
                    mb: 2,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                }}
            >
                <FilterAltOutlinedIcon />
                {t("products.filter")}
            </Typography>

            <Box
                sx={{
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    flexWrap: "wrap",
                    gap: 2,
                }}
            >
                <TextField
                    label={t("products.minPrice")}
                    type="number"
                    size="small"
                    value={minPrice}
                    onChange={(e) => {
                        setMinPrice(e.target.value);
                        setFilterError("");
                    }}
                    sx={{ width: { xs: "100%", md: 180 } }}
                />

                <TextField
                    label={t("products.maxPrice")}
                    type="number"
                    size="small"
                    value={maxPrice}
                    onChange={(e) => {
                        setMaxPrice(e.target.value);
                        setFilterError("");
                    }}
                    sx={{ width: { xs: "100%", md: 180 } }}
                />

                <TextField
                    select
                    label={t("products.rating")}
                    size="small"
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                    sx={{ width: { xs: "100%", md: 180 } }}
                >
                    <MenuItem value="">
                        {t("products.allRatings")}
                    </MenuItem>

                    {[5, 4, 3, 2, 1].map((value) => (
                        <MenuItem key={value} value={value}>
                            {"★".repeat(value)}
                            {"☆".repeat(5 - value)}
                        </MenuItem>
                    ))}
                </TextField>

                <Button type="submit" variant="contained">
                    {t("products.applyFilters")}
                </Button>

                <Button
                    type="button"
                    variant="outlined"
                    onClick={handleClearFilters}
                >
                    {t("products.clearFilters")}
                </Button>
            </Box>

            {filterError && (
                <Alert severity="warning" sx={{ mt: 2 }}>
                    {t(filterError)}
                </Alert>
            )}
        </Paper>
    );
}