import { Box, TextField, MenuItem } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function ProductSort({
    categories,
    categoryId,
    handleCategoryChange,
    sortOption,
    handleSortChange,
    categoriesLoading,
    categoriesError,
}) {
    const { t } = useTranslation();

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                flexWrap: "wrap",
                gap: 2,
            }}
        >
            <TextField
                select
                label={t("categories.title")}
                value={categoryId}
                onChange={handleCategoryChange}
                disabled={categoriesLoading || categoriesError}
                size="small"
                sx={{ width: { xs: "100%", sm: 200 } }}
            >
                <MenuItem value="">
                    {t("categories.allCategories")}
                </MenuItem>

                {categoryId !== "" &&
                    !categories.some(
                        (category) => Number(category.id) === categoryId
                    ) && (
                        <MenuItem value={categoryId}>
                            {categoryId}
                        </MenuItem>
                    )}

                {categories.map((category) => (
                    <MenuItem
                        key={category.id}
                        value={Number(category.id)}
                    >
                        {category.name}
                    </MenuItem>
                ))}
            </TextField>

            <TextField
                select
                label={t("products.sort")}
                value={sortOption}
                onChange={handleSortChange}
                size="small"
                sx={{ width: { xs: "100%", sm: 250 } }}
            >
                <MenuItem value="">
                    {t("products.defaultSort")}
                </MenuItem>

                <MenuItem value="nameAsc">
                    {t("products.nameAsc")}
                </MenuItem>

                <MenuItem value="nameDesc">
                    {t("products.nameDesc")}
                </MenuItem>

                <MenuItem value="priceAsc">
                    {t("products.priceLowToHigh")}
                </MenuItem>

                <MenuItem value="priceDesc">
                    {t("products.priceHighToLow")}
                </MenuItem>

                <MenuItem value="rateAsc">
                    {t("products.lowestRated")}
                </MenuItem>

                <MenuItem value="rateDesc">
                    {t("products.highestRated")}
                </MenuItem>
            </TextField>
        </Box>
    );
}