import {
    Box,
    Container,
    Paper,
    Typography,
    Avatar,
    Button,
    Divider,
} from "@mui/material";

import { NavLink, Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";

import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

export default function ProfileLayout() {
    const { t } = useTranslation();

    const linkStyle = {
        justifyContent: "flex-start",
        color: "text.primary",
        py: { xs: 1.5, md: 2 },
        px: 2,

        "&.active": {
            backgroundColor: "action.selected",
            color: "primary.main",
            fontWeight: 700,
        },

        "&:hover": {
            backgroundColor: "action.hover",
        },
    };

    return (
        <Box
            sx={{
                backgroundColor: "background.default",
                minHeight: "70vh",
                 py: { xs: 3, md: 6 },
            }}
        >
            <Container maxWidth="lg">
                <Typography
                    variant="h4"
                    color="primary.main"
                    sx={{
                        mb: { xs: 2, md: 4 },
                        fontWeight: 700,
                        fontSize: { xs: 24, sm: 28, md: 34 },
                    }}
                >
                    {t("profile.title")}
                </Typography>

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "minmax(0, 1fr)",
                            md: "minmax(0, 1fr) minmax(0, 3fr)",
                        },
                        gap: { xs: 2, md: 4 },
                        alignItems: "start",
                    }}
                >
                    <Paper
                        elevation={2}
                        sx={{
                            p: { xs: 2, md: 3 },
                            border: 1,
                            borderColor: "divider",
                            backgroundColor: "background.paper",
                        }}
                    >
                        <Avatar
                            sx={{
                                width: 80,
                                height: 80,
                                mx: "auto",
                                mb: 2,
                                bgcolor: "primary.main",
                                color: "primary.contrastText",
                            }}
                        >
                            <PersonOutlineIcon sx={{ fontSize: 45 }} />
                        </Avatar>

                        <Typography
                            variant="h6"
                           sx={{ textAlign: "center" }}
                            color="text.primary"
                        >
                            {t("profile.title")}
                        </Typography>

                        <Divider sx={{ my: 3 }} />

                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 1,
                            }}
                        >
                            <Button
                                component={NavLink}
                                to="/profile"
                                end
                                fullWidth
                                startIcon={<PersonOutlineIcon />}
                                sx={linkStyle}
                            >
                                {t("profile.personalInfo")}
                            </Button>

                            <Button
                                component={NavLink}
                                to="/profile/orders"
                                fullWidth
                                startIcon={<ShoppingBagOutlinedIcon />}
                                sx={linkStyle}
                            >
                                {t("profile.myOrders")}
                            </Button>
                        </Box>
                    </Paper>

                    <Box sx={{ minWidth: 0 }}>
                        <Outlet />
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}