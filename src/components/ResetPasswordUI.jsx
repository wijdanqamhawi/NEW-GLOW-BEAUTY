import { Link } from "react-router-dom";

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
  LockOutlined,
  PinOutlined,
  SpaOutlined,
} from "@mui/icons-material";

export default function ResetPasswordUI({
  register,
  errors,
  isSubmitting,
  serverError,
  success,
  onSubmit,
}) {
  const fieldStyle = {
    mb: 2,
    "& .MuiOutlinedInput-root": {
      backgroundColor: "background.paper",
    },
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        marginLeft: "calc(50% - 50vw)",
        display: "flex",
        backgroundColor: "background.default",
      }}
    >
      <Box
        sx={{
          width: "42%",
          display: { xs: "none", md: "block" },
          backgroundColor: "action.selected",
          backgroundImage: 'url("/images/login-beauty.png")',
          backgroundSize: "auto 85%",
          backgroundPosition: "center bottom",
          backgroundRepeat: "no-repeat",
          borderTopRightRadius: "38% 25%",
          borderBottomRightRadius: "30% 35%",
        }}
      />

      <Box
        sx={{
          width: { xs: "100%", md: "58%" },
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          px: 3,
          py: 5,
        }}
      >
        <Container maxWidth="xs">
          <Box
            sx={{
              backgroundColor: "background.paper",
              p: 4,
              borderRadius: "20px",
              boxShadow: 3,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
                mb: 2,
              }}
            >
              <SpaOutlined color="primary" />

              <Typography
                fontWeight={700}
                color="text.primary"
              >
                Glow & Beauty
              </Typography>
            </Box>

            <Typography
              variant="h5"
              fontWeight={700}
              textAlign="center"
              color="text.primary"
              sx={{ mb: 1 }}
            >
              Reset Password
            </Typography>

            <Typography
              textAlign="center"
              color="text.secondary"
              sx={{ mb: 3, fontSize: 13 }}
            >
              Enter your email, verification code,
              and new password.
            </Typography>

            {serverError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {serverError}
              </Alert>
            )}

            {success && (
              <Alert severity="success" sx={{ mb: 2 }}>
                Password reset successfully!
              </Alert>
            )}

            <Box component="form" onSubmit={onSubmit}>
              <TextField
                label="Email Address"
                placeholder="Enter your email"
                fullWidth
                size="small"
                {...register("email")}
                error={!!errors.email}
                helperText={errors.email?.message}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailOutlined color="primary" />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={fieldStyle}
              />

              <TextField
                label="Verification Code"
                placeholder="Enter verification code"
                fullWidth
                size="small"
                {...register("code")}
                error={!!errors.code}
                helperText={errors.code?.message}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <PinOutlined color="primary" />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={fieldStyle}
              />

              <TextField
                label="New Password"
                placeholder="Enter new password"
                type="password"
                fullWidth
                size="small"
                {...register("newPassword")}
                error={!!errors.newPassword}
                helperText={errors.newPassword?.message}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockOutlined color="primary" />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={fieldStyle}
              />

              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                disabled={isSubmitting}
                sx={{
                  mt: 1,
                  py: 1.2,
                }}
              >
                {isSubmitting ? "Loading..." : "Reset Password"}
              </Button>
            </Box>

            <Typography
              textAlign="center"
              sx={{ mt: 3, fontSize: 13 }}
            >
              <Box
                component={Link}
                to="/login"
                sx={{
                  color: "primary.main",
                  textDecoration: "none",
                  fontWeight: 600,
                  "&:hover": {
                    color: "primary.dark",
                  },
                }}
              >
                Back to Login
              </Box>
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}