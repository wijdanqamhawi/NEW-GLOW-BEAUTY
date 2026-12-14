import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Alert,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  Divider,
} from "@mui/material";

import {
  PersonOutlined,
  AlternateEmail,
  EmailOutlined,
  LockOutlined,
  PhoneOutlined,
  SpaOutlined,
  FavoriteBorderOutlined,
  Google,
  Apple,
} from "@mui/icons-material";

export default function RegisterUI({
  register,
  errors,
  isSubmitting,
  serverError,
  success,
  onSubmit,
}) {
  const { t } = useTranslation();

  const fieldStyle = {
    mb: 1.3,

    "& .MuiOutlinedInput-root": {
      color: "text.primary",
      backgroundColor: "transparent",
      fontSize: 12,
    },
  };

  const inputIconColor = "text.secondary";

  const socialButtonStyle = {
    color: "text.primary",
    borderColor: "divider",
    fontSize: 11,

    "&:hover": {
      borderColor: "primary.main",
      backgroundColor: "action.hover",
    },
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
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
          backgroundImage: 'url("/images/register-beauty.png")',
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
          minHeight: "100vh",
          minWidth: 0,

          background: (theme) =>
            `linear-gradient(
              135deg,
              ${theme.palette.background.default} 0%,
              ${theme.palette.background.paper} 100%
            )`,

          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: 2, md: 4 },
          py: 3,
          boxSizing: "border-box",
        }}
      >
        <Container maxWidth="xs" sx={{ px: "0 !important" }}>
          <Box
            sx={{
              width: "100%",
              maxWidth: 430,
              mx: "auto",
              backgroundColor: "background.paper",
              border: 1,
              borderColor: "divider",
              borderRadius: "22px",
              boxShadow: 3,
              p: { xs: 2.5, sm: 3 },
              boxSizing: "border-box",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 1,
                mb: 1.5,
              }}
            >
              <Box
                sx={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  backgroundColor: "primary.main",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <SpaOutlined
                  sx={{
                    color: "primary.contrastText",
                    fontSize: 18,
                  }}
                />
              </Box>

              <Typography
                sx={{
                  color: "text.primary",
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                {t("register.brand")}
              </Typography>
            </Box>

            <Typography
              variant="h4"
              component="h1"
              sx={{
                textAlign: "center",
                color: "text.primary",
                fontSize: 23,
                fontWeight: 700,
                mb: 0.5,
              }}
            >
              {t("register.title")}
            </Typography>

            <Typography
              sx={{
                textAlign: "center",
                color: "text.secondary",
                fontSize: 11,
                mb: 2,
              }}
            >
              {t("register.subtitle")}
            </Typography>

            {serverError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {serverError}
              </Alert>
            )}

            {success && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {t("register.success")}
              </Alert>
            )}

            <Box component="form" onSubmit={onSubmit}>
              <TextField
                label={t("register.fullName")}
                placeholder={t("register.fullNamePlaceholder")}
                {...register("fullName")}
                error={!!errors.fullName}
                helperText={
                  errors.fullName?.message
                    ? t(errors.fullName.message)
                    : ""
                }
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonOutlined
                          sx={{
                            color: inputIconColor,
                            fontSize: 18,
                          }}
                        />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={fieldStyle}
              />

              <TextField
                label={t("register.userName")}
                placeholder={t("register.userNamePlaceholder")}
                {...register("userName")}
                error={!!errors.userName}
                helperText={
                  errors.userName?.message
                    ? t(errors.userName.message)
                    : ""
                }
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <AlternateEmail
                          sx={{
                            color: inputIconColor,
                            fontSize: 18,
                          }}
                        />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={fieldStyle}
              />

              <TextField
                label={t("register.email")}
                placeholder={t("register.emailPlaceholder")}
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
                            color: inputIconColor,
                            fontSize: 18,
                          }}
                        />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={fieldStyle}
              />

              <TextField
                label={t("register.password")}
                placeholder={t("register.passwordPlaceholder")}
                type="password"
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
                            color: inputIconColor,
                            fontSize: 18,
                          }}
                        />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={fieldStyle}
              />

              <TextField
                label={t("register.phoneNumber")}
                placeholder="05XXXXXXXX"
                {...register("phoneNumber")}
                error={!!errors.phoneNumber}
                helperText={
                  errors.phoneNumber?.message
                    ? t(errors.phoneNumber.message)
                    : ""
                }
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <PhoneOutlined
                          sx={{
                            color: inputIconColor,
                            fontSize: 18,
                          }}
                        />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={fieldStyle}
              />

              <FormControlLabel
                control={
                  <Checkbox
                    sx={{
                      p: 0.5,
                      mr: 1,
                    }}
                  />
                }
                label={
                  <Typography
                    sx={{
                      color: "text.secondary",
                      fontSize: "11px",
                      lineHeight: 1.6,
                      textAlign: "start",
                    }}
                  >
                    {t("register.terms")}
                  </Typography>
                }
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  ml: 0,
                  mr: 0,
                  mb: 2,
                  width: "100%",
                  "& .MuiFormControlLabel-label": {
                    flex: 1,
                    mt: "3px",
                  },
                }}
              />

              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                disabled={isSubmitting}
                startIcon={<FavoriteBorderOutlined />}
                sx={{
                  py: 1.2,
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                {isSubmitting
                  ? t("common.loading")
                  : t("register.submit")}
              </Button>

              <Divider
                sx={{
                  my: 2.2,
                  color: "text.secondary",
                  fontSize: 10,
                  "&::before, &::after": {
                    borderColor: "divider",
                  },
                }}
              >
                {t("register.orContinueWith")}
              </Divider>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  gap: 1.5,
                }}
              >
                <Button
                  variant="outlined"
                  fullWidth
                  sx={socialButtonStyle}
                >
                  <Google
                    sx={{
                      color: "#4285F4",
                      fontSize: 18,
                      mr: 1,
                    }}
                  />
                  {t("register.google")}
                </Button>

                <Button
                  variant="outlined"
                  fullWidth
                  sx={socialButtonStyle}
                >
                  <Apple
                    sx={{
                      fontSize: 18,
                      mr: 1,
                    }}
                  />
                  {t("register.apple")}
                </Button>
              </Box>

              <Typography
                sx={{
                  textAlign: "center",
                  mt: 2.5,
                  color: "text.secondary",
                  fontSize: 11,
                }}
              >
                {t("register.haveAccount")}{" "}

                <Box
                  component={Link}
                  to="/login"
                  sx={{
                    color: "primary.main",
                    fontWeight: 700,
                    textDecoration: "none",
                    "&:hover": {
                      color: "primary.dark",
                    },
                  }}
                >
                  {t("register.login")}
                </Box>
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}