import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Alert,
  InputAdornment,
  Divider,
} from "@mui/material";

import {
  EmailOutlined,
  LockOutlined,
  SpaOutlined,
  DarkModeOutlined,
  LoginOutlined,
  Google,
  Facebook,
} from "@mui/icons-material";

export default function LoginUI({
  register,
  errors,
  isSubmitting,
  serverError,
  success,
  onSubmit,
}) {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "stretch",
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
          overflow: "hidden",
        }}
      />

      <Box
        sx={{
          width: { xs: "100%", md: "calc(62% - 30px)" },
          minWidth: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          py: { xs: 4, md: 3 },
          px: { xs: 2, md: 4 },
          boxSizing: "border-box",
        }}
      >
        <DarkModeOutlined
          sx={{
            position: "absolute",
            top: 30,
            right: 35,
            fontSize: 19,
            color: "text.secondary",
          }}
        />

        <Container
          maxWidth="sm"
          sx={{
            px: "0 !important",
            width: "100%",
          }}
        >
          <Box
            sx={{
              backgroundColor: "background.paper",
              boxShadow: 3,
              p: { xs: 3, sm: 4 },
              borderRadius: "28px",
              width: "100%",
              maxWidth: "500px",
              mx: "auto",
              boxSizing: "border-box",
            }}
          >
            <Box sx={{ textAlign: "center", mb: 2 }}>
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  backgroundColor: "action.hover",
                  borderRadius: "30px",
                  px: 2,
                  py: 0.8,
                }}
              >
                <SpaOutlined
                  sx={{
                    color: "primary.main",
                    fontSize: 18,
                  }}
                />

                <Typography
                  sx={{
                    fontSize: 10,
                    color: "primary.dark",
                    fontWeight: 700,
                    letterSpacing: 0.7,
                  }}
                >
                  {t("login.brand")}
                </Typography>
              </Box>
            </Box>

            <Typography
              variant="h4"
              component="h1"
              sx={{
                textAlign: "center",
                mb: 1,
                fontWeight: 700,
                color: "text.primary",
                fontSize: { xs: 29, sm: 34 },
              }}
            >
              {t("login.title")}
            </Typography>

            <Typography
              sx={{
                textAlign: "center",
                color: "text.secondary",
                fontSize: 12,
                mb: 3,
              }}
            >
              {t("login.subtitle")}
            </Typography>

            {serverError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {serverError}
              </Alert>
            )}

            {success && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {t("login.success")}
              </Alert>
            )}

            <Box component="form" onSubmit={onSubmit}>
              <TextField
                label={t("login.email")}
                placeholder={t("login.emailPlaceholder")}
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
                            fontSize: 19,
                            color: "text.secondary",
                          }}
                        />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "9px",
                  },
                }}
              />

              <TextField
                label={t("login.password")}
                placeholder={t("login.passwordPlaceholder")}
                type="password"
                margin="normal"
                {...register("password")}
                error={!!errors.password}
                helperText={
                  errors.password?.message
                    ? t(errors.password.message)
                    : ""
                }
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockOutlined
                          sx={{
                            fontSize: 19,
                            color: "text.secondary",
                          }}
                        />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "9px",
                  },
                }}
              />

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mt: 1,
                  mb: 2,
                }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      {...register("rememberMe")}
                      sx={{
                        color: "primary.main",
                      }}
                    />
                  }
                  label={
                    <Typography sx={{ fontSize: 12 }}>
                      {t("login.rememberMe")}
                    </Typography>
                  }
                />

                <Button
                  component={Link}
                  to="/send-code"
                  color="primary"
                  sx={{
                    fontSize: 11,
                    minWidth: 0,
                  }}
                >
                  {t("login.forgotPassword")}
                </Button>
              </Box>

              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                disabled={isSubmitting}
                startIcon={<LoginOutlined />}
                sx={{
                  mt: 1,
                  py: 1.3,
                }}
              >
                {isSubmitting
                  ? t("common.loading")
                  : t("login.submit")}
              </Button>

              <Divider
                sx={{
                  my: 3,
                  color: "text.secondary",
                  fontSize: 11,
                }}
              >
                {t("login.orContinueWith")}
              </Divider>

              <Box sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                gap: 2,
              }}>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={
                    <Google
                      sx={{
                        color: "#4285F4",
                        fontSize: 18,
                      }}
                    />
                  }
                  sx={{
                    borderColor: "divider",
                    color: "text.primary",
                    fontSize: 12,
                  }}
                >
                  {t("login.google")}
                </Button>

                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={
                    <Facebook
                      sx={{
                        color: "#1877F2",
                        fontSize: 18,
                      }}
                    />
                  }
                  sx={{
                    borderColor: "divider",
                    color: "text.primary",
                    fontSize: 12,
                  }}
                >
                  {t("login.facebook")}
                </Button>
              </Box>

              <Typography
                sx={{
                  textAlign: "center",
                  mt: 3,
                  fontSize: 12,
                  color: "text.secondary",
                }}
              >
                {t("login.noAccount")}{" "}

                <Box
                  component={Link}
                  to="/register"
                  sx={{
                    color: "primary.main",
                    textDecoration: "none",
                    fontWeight: 600,
                  }}
                >
                  {t("login.createAccount")}
                </Box>
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}