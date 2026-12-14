import { Box, Paper, Typography, TextField, Button } from "@mui/material";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import { useTranslation } from "react-i18next";

export default function ProductSearch({
    searchInput,
    setSearchInput,
    handleSearch,
    handleClearSearch,
}) {
    const { t } = useTranslation();

    return (
        <Paper
            component="form"
            onSubmit={handleSearch}
            elevation={0}
            sx={{
                p: { xs: 2, md: 3 },
                mb: 3,
                border: 1,
                borderColor: "divider",
            }}
        >
            <Typography
                variant="h6"
                color="primary.main"
                sx={{ mb: 2, display: "flex", alignItems: "center", gap: 1 }}
            >
                <SearchOutlinedIcon />
                {t("products.search")}
            </Typography>

            <Box
                sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    flexWrap: "wrap",
                    gap: 2,
                }}
            >
                <TextField
                    label={t("products.search")}
                    placeholder={t("products.searchPlaceholder")}
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    size="small"
                    sx={{ width: { xs: "100%", sm: 400 } }}
                />

                <Button
                    type="submit"
                    variant="contained"
                    startIcon={<SearchOutlinedIcon />}
                >
                    {t("products.searchButton")}
                </Button>

                <Button
                    type="button"
                    variant="outlined"
                    onClick={handleClearSearch}
                >
                    {t("products.clearSearch")}
                </Button>
            </Box>
        </Paper>
    );
}