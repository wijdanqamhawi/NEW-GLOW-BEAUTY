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
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        marginLeft: "calc(50% - 50vw)",
        display: "flex",
        backgroundColor: "background.default",
        overflowX: "hidden",
      }}
    >
      <Box
        sx={{
          width: { md: "38%" },
          height: "720px",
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
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: { xs: 2, md: 4 },
          py: 3,
          boxSizing: "border-box",
        }}
      >
        <Container maxWidth="sm">
          <Box
            sx={{
              backgroundColor: "background.paper",
              boxShadow: 3,
              borderRadius: "28px",
              p: { xs: 3, sm: 4 },
              maxWidth: "500px",
              mx: "auto",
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
                GLOW & BEAUTY ATELIER
              </Typography>
            </Box>

            <Typography
              variant="h4"
              component="h1"
              sx={{
                textAlign: "center",
                fontWeight: 700,
                color: "text.primary",
                fontSize: 30,
                mb: 1,
              }}
            >
              Forgot Password?
            </Typography>

            <Typography
              sx={{
                textAlign: "center",
                color: "text.secondary",
                fontSize: 13,
                mb: 3,
              }}
            >
              Enter your email address to receive a verification code.
            </Typography>

            {serverError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {serverError}
              </Alert>
            )}

            {success && (
              <Alert severity="success" sx={{ mb: 2 }}>
                Verification code requested successfully.
              </Alert>
            )}

            <Box component="form" onSubmit={onSubmit}>
              <TextField
                label="EMAIL ADDRESS"
                placeholder="Enter your email address"
                fullWidth
                margin="normal"
                size="small"
                {...register("email")}
                error={!!errors.email}
                helperText={errors.email?.message}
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
                {isSubmitting ? "Sending..." : "Send Code"}
              </Button>

              <Button
                component={Link}
                to="/login"
                color="primary"
                fullWidth
                startIcon={<ArrowBackOutlined />}
                sx={{ mt: 2 }}
              >
                Back to Login
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}