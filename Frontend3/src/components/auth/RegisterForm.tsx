import {
  Box,
  Button,
  Stack,
  TextField,
  Typography,
  Paper,
  InputAdornment,
  IconButton,
  Link,
} from "@mui/material";

import {
  Person as PersonIcon,
  Email as EmailIcon,
  Lock as LockIcon,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

import { useState } from "react";

import { Formik } from "formik";

import * as Yup from "yup";

import toast from "react-hot-toast";

import { useNavigate } from "react-router-dom";

import { authApi } from "../../api/authApi";

import { motion } from "framer-motion";

import GoogleLoginButton from "./GoogleLoginButton";

const validationSchema = Yup.object({
  name: Yup.string()
    .min(2, "Name must be at least 2 characters")
    .required("Name is required"),

  email: Yup.string().email("Invalid email").required("Email is required"),

  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[0-9]/, "Password must contain at least one number")
    .required("Password is required"),
});

export default function RegisterForm() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: (theme) =>
          theme.palette.mode === "dark"
            ? "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)"
            : "linear-gradient(135deg, #eff6ff 0%, #f5f3ff 100%)",
        p: 2,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 4,
            maxWidth: 480,
            width: "100%",
            border: (theme) => `1px solid ${theme.palette.divider}`,
            background: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(30, 41, 59, 0.8)"
                : "rgba(255, 255, 255, 0.9)",
            backdropFilter: "blur(10px)",
          }}
        >
          <Formik
            initialValues={{
              name: "",
              email: "",
              password: "",
            }}
            validationSchema={validationSchema}
            onSubmit={async (values, { setSubmitting }) => {
              try {
                await authApi.register({
                  ...values,
                  role: "author",
                });

                console.log("REGISTER SUCCESS");

                toast.success(
                  "Account created! Please verify your email."
                );

                navigate(
                  `/auth/verify-otp?email=${encodeURIComponent(values.email)}`
                );
              } catch (error) {
                console.error(error);

                toast.error("Registration failed");
              } finally {
                setSubmitting(false);
              }
            }}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleSubmit,
              isSubmitting,
            }) => (
              <Box
                component="form"
                onSubmit={handleSubmit}
              >
                <Stack spacing={3}>
                  <Box sx={{ textAlign: "center", mb: 2 }}>
                    <Typography
                      variant="h3"
                      fontWeight={700}
                      gutterBottom
                      sx={{
                        background:
                          "linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      Create Account
                    </Typography>

                    <Typography
                      variant="body1"
                      color="text.secondary"
                    >
                      Join our community of content creators
                    </Typography>
                  </Box>

                  <TextField
                    label="Full Name"
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    error={touched.name && Boolean(errors.name)}
                    helperText={touched.name ? errors.name : ""}
                    fullWidth
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonIcon color="action" />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": { borderRadius: 2 },
                    }}
                  />

                  <TextField
                    label="Email Address"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    error={touched.email && Boolean(errors.email)}
                    helperText={touched.email ? errors.email : ""}
                    fullWidth
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailIcon color="action" />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": { borderRadius: 2 },
                    }}
                  />

                  <TextField
                    label="Password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={values.password}
                    onChange={handleChange}
                    error={touched.password && Boolean(errors.password)}
                    helperText={touched.password ? errors.password : ""}
                    fullWidth
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockIcon color="action" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                            edge="end"
                          >
                            {showPassword ? (
                              <VisibilityOff />
                            ) : (
                              <Visibility />
                            )}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": { borderRadius: 2 },
                    }}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={isSubmitting}
                    sx={{
                      py: 1.5,
                      fontSize: "1rem",
                      fontWeight: 600,
                      borderRadius: 2,
                      background:
                        "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                      boxShadow:
                        "0 4px 14px 0 rgba(37, 99, 235, 0.39)",
                      "&:hover": {
                        background:
                          "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
                      },
                    }}
                  >
                    {isSubmitting ? "Creating Account..." : "Create Account"}
                  </Button>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    align="center"
                  >
                    By signing up, you agree to our Terms of Service and
                    Privacy Policy
                  </Typography>

                  <Box sx={{ position: "relative", my: 2 }}>
                    <Divider />
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        background: (theme) =>
                          theme.palette.mode === "dark"
                            ? "rgba(30, 41, 59, 1)"
                            : "white",
                        px: 2,
                      }}
                    >
                      or continue with
                    </Typography>
                  </Box>

                  <GoogleLoginButton />

                  <Box sx={{ textAlign: "center" }}>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      Already have an account?{" "}
                      <Link
                        component="button"
                        variant="body2"
                        onClick={() => navigate("/auth/login")}
                        sx={{
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        Sign In
                      </Link>
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            )}
          </Formik>
        </Paper>
      </motion.div>
    </Box>
  );
}

function Divider({ children }: { children?: React.ReactNode }) {
  return (
    <Box
      sx={{
        borderTop: (theme) => `1px solid ${theme.palette.divider}`,
        position: "relative",
      }}
    >
      {children}
    </Box>
  );
}
