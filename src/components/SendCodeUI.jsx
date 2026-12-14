import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Alert,
  InputAdornment,
} from "@mui/material";

import {
  EmailOutlined,
  ArrowBackOutlined,
  MarkEmailReadOutlined,
  SpaOutlined,
} from "@mui/icons-material";

export default function SendCodeUI({
  register,
  errors,
  isSubmitting,
  serverError,
  success,
  onSubmit,
}) {
  const { t, i18n } = useTranslation();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        backgroundColor: "background.default",
        overflowX: "hidden",
        boxSizing: "border-box",
      }}
    >
      <Box
        sx={{
          width: { md: "38%" },
          height: { md: "600px", lg: "720px" },
          flexShrink: 0,
          display: { xs: "none", md: "block" },
          backgroundImage: 'url("/images/login-beauty.png")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          ml: "30px",
          borderRadius: "28px",
          alignSelf: "center",
        }}
      />

      <Box
        sx={{
          width: { xs: "100%", md: "calc(62% - 30px)" },
          minHeight: "100vh",
          minWidth: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: 2, md: 4 },
          py: 3,
          boxSizing: "border-box",
        }}
      >
        <Container maxWidth="sm" disableGutters>
          <Box
            sx={{
              backgroundColor: "background.paper",
              boxShadow: 3,
              borderRadius: "28px",
              p: { xs: 2, sm: 4 },
              width: "100%",
              maxWidth: "500px",
              mx: "auto",
              boxSizing: "border-box",
            }}
          >
            <Box sx={{ textAlign: "center", mb: 2 }}>
              <SpaOutlined
                sx={{
                  fontSize: 28,
                  color: "primary.main",
                }}
              />

              <Typography
                sx={{
                  fontSize: 11,
                  color: "primary.dark",
                  fontWeight: 700,
                }}
              >
                {t("login.brand")}
              </Typography>
            </Box>

            <Typography
              variant="h4"
              component="h1"
              sx={{
                textAlign: "center",
                fontWeight: 700,
                color: "text.primary",
                fontSize: { xs: 24, sm: 30 },
                mb: 1,
              }}
            >
              {t("sendCode.title")}
            </Typography>

            <Typography
              sx={{
                textAlign: "center",
                color: "text.secondary",
                fontSize: 13,
                mb: 3,
              }}
            >
              {t("sendCode.subtitle")}
            </Typography>

            {serverError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {serverError}
              </Alert>
            )}

            {success && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {t("sendCode.success")}
              </Alert>
            )}

            <Box component="form" onSubmit={onSubmit}>
              <TextField
                fullWidth
                label={t("sendCode.email")}
                placeholder={t("sendCode.emailPlaceholder")}
                margin="normal"
                {...register("email")}
                error={!!errors.email}
                helperText={
                  errors.email?.message
                    ? t(errors.email.message)
                    : ""
                }
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailOutlined
                          sx={{
                            color: "text.secondary",
                            fontSize: 19,
                          }}
                        />
                      </InputAdornment>
                    ),
                  },
                }}
              />

              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                disabled={isSubmitting}
                startIcon={<MarkEmailReadOutlined />}
                sx={{
                  mt: 2,
                  py: 1.3,
                }}
              >
                {isSubmitting
                  ? t("sendCode.sending")
                  : t("sendCode.submit")}
              </Button>

              <Button
                component={Link}
                to="/login"
                color="primary"
                fullWidth
                startIcon={
                  <ArrowBackOutlined
                    sx={{
                      transform:
                        i18n.dir() === "rtl"
                          ? "rotate(180deg)"
                          : "none",
                    }}
                  />
                }
                sx={{ mt: 2 }}
              >
                {t("sendCode.backToLogin")}
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}