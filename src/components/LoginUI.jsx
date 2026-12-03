import { Link } from "react-router-dom";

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
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        marginLeft: "calc(50% - 50vw)",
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
                  GLOW & BEAUTY ATELIER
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
              Welcome Back
            </Typography>

            <Typography
              sx={{
                textAlign: "center",
                color: "text.secondary",
                fontSize: 12,
                mb: 3,
              }}
            >
              Sign in to continue your personalized beauty ritual
            </Typography>

            {serverError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {serverError}
              </Alert>
            )}

            {success && (
              <Alert severity="success" sx={{ mb: 2 }}>
                Login successful!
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
                  "& .MuiInputLabel-root": {
                    fontSize: 12,
                  },
                }}
              />

              <TextField
                label="PASSWORD"
                placeholder="Enter your password"
                type="password"
                fullWidth
                margin="normal"
                size="small"
                {...register("password")}
                error={!!errors.password}
                helperText={errors.password?.message}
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
                  "& .MuiInputLabel-root": {
                    fontSize: 12,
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
                      size="small"
                      color="primary"
                      {...register("rememberMe")}
                      sx={{
                        color: "primary.main",
                      }}
                    />
                  }
                  label={
                    <Typography sx={{ fontSize: 12 }}>
                      Remember me
                    </Typography>
                  }
                />

                <Button
                  component={Link}
                  to="/send-code"
                  color="primary"
                  sx={{
                    fontSize: 11,
                    textTransform: "none",
                    minWidth: 0,
                  }}
                >
                  Forgot Password?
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
                  borderRadius: "30px",
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                {isSubmitting
                  ? "Loading..."
                  : "Sign In to Account"}
              </Button>

              <Divider
                sx={{
                  my: 3,
                  color: "text.secondary",
                  fontSize: 11,
                }}
              >
                OR SIGN IN WITH
              </Divider>

              <Box sx={{ display: "flex", gap: 2 }}>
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
                    borderRadius: "30px",
                    borderColor: "divider",
                    color: "text.primary",
                    textTransform: "none",
                    fontSize: 12,
                  }}
                >
                  Google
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
                    borderRadius: "30px",
                    borderColor: "divider",
                    color: "text.primary",
                    textTransform: "none",
                    fontSize: 12,
                  }}
                >
                  Facebook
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
                Don't have an account yet?{" "}

                <Box
                  component={Link}
                  to="/register"
                  sx={{
                    color: "primary.main",
                    textDecoration: "none",
                    fontWeight: 600,
                  }}
                >
                  Create Account
                </Box>
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}