import { Box, Pagination, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function ProductPagination({
    page,
    totalPages,
    totalCount,
    currentLimit,
    productsCount,
    handlePageChange,
}) {
    const { t } = useTranslation();

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
                mt: { xs: 3, md: 5 },
            }}
        >
            {totalPages > 1 && (
                <Pagination
                    count={totalPages}
                    page={page}
                    onChange={handlePageChange}
                    color="primary"
                    shape="rounded"
                    showFirstButton
                    showLastButton
                    getItemAriaLabel={(type, number) =>
                        t(`products.pagination.${type}`, {
                            page: number,
                        })
                    }
                    siblingCount={0}
                    boundaryCount={1}
                    sx={{
                        "& .MuiPagination-ul": {
                            justifyContent: "center",
                        },
                    }}
                />
            )}

            <Typography variant="body2" color="text.secondary">
                {t("products.showingProducts", {
                    from: (page - 1) * currentLimit + 1,
                    to: Math.min(
                        (page - 1) * currentLimit + productsCount,
                        totalCount
                    ),
                    total: totalCount,
                })}
            </Typography>
        </Box>
    );
}