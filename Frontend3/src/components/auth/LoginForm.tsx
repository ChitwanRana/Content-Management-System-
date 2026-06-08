import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  Divider,
  Stack,
  TextField,
  Typography,
  Paper,
  InputAdornment,
  IconButton,
  Link,
} from "@mui/material";

import {
  Email as EmailIcon,
  Lock as LockIcon,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

import { useState } from "react";

import { Formik } from "formik";

import * as Yup from "yup";

import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";

import GoogleLoginButton from "./GoogleLoginButton";

import { motion } from "framer-motion";

interface LoginFormProps {
  adminOnly?: boolean;
}

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),

  password: Yup.string().required("Password is required"),
});

export default function LoginForm({ adminOnly = false }: LoginFormProps) {
  const navigate = useNavigate();

  const { login } = useAuth();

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
              email: "",
              password: "",
            }}
            validationSchema={validationSchema}
            onSubmit={async (values, { setSubmitting }) => {
              try {
                console.log("STEP 1");

                const currentUser = await login(
                  values.email,
                  values.password
                );

                console.log("STEP 2", currentUser);

                const role = currentUser.role;

                console.log("STEP 3 ROLE", role);

                if (adminOnly && role !== "admin") {
                  toast.error("Admin access only");

                  return;
                }

                if (role === "admin") {
                  navigate("/admin/dashboard");
                } else {
                  navigate("/app/workspace");
                }

                console.log("STEP 4");

                toast.success("Login successful");
              } catch (error: any) {
                console.error("LOGIN ERROR", error);

                console.error("LOGIN RESPONSE ERROR", error?.response?.data);

                toast.error(
                  error?.response?.data?.detail ||
                    error?.response?.data?.error?.message ||
                    "Login failed"
                );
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
                      {adminOnly ? "Admin Portal" : "Welcome Back"}
                    </Typography>

                    <Typography
                      variant="body1"
                      color="text.secondary"
                    >
                      {adminOnly
                        ? "Sign in to access the admin dashboard"
                        : "Sign in to continue to your workspace"}
                    </Typography>
                  </Box>

                  <TextField
                    label="Email Address"
                    name="email"
                    fullWidth
                    value={values.email}
                    onChange={handleChange}
                    error={touched.email && Boolean(errors.email)}
                    helperText={touched.email ? errors.email : ""}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailIcon color="action" />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                      },
                    }}
                  />

                  <TextField
                    label="Password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    fullWidth
                    value={values.password}
                    onChange={handleChange}
                    error={touched.password && Boolean(errors.password)}
                    helperText={touched.password ? errors.password : ""}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <LockIcon color="action" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() =>
                              setShowPassword(!showPassword)
                            }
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
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                      },
                    }}
                  />

                  {!adminOnly && (
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                      }}
                    >
                      <Link
                        component="button"
                        variant="body2"
                        onClick={() =>
                          navigate("/auth/forgot-password")
                        }
                        sx={{ cursor: "pointer" }}
                      >
                        Forgot password?
                      </Link>
                    </Box>
                  )}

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
                    {isSubmitting ? "Signing in..." : "Sign In"}
                  </Button>

                  {!adminOnly && (
                    <>
                      <Divider sx={{ my: 2 }}>or continue with</Divider>

                      <GoogleLoginButton />

                      <Box sx={{ textAlign: "center" }}>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                        >
                          Don't have an account?{" "}
                          <Link
                            component="button"
                            variant="body2"
                            onClick={() =>
                              navigate("/auth/register")
                            }
                            sx={{
                              fontWeight: 600,
                              cursor: "pointer",
                            }}
                          >
                            Create Account
                          </Link>
                        </Typography>
                      </Box>
                    </>
                  )}
                </Stack>
              </Box>
            )}
          </Formik>
        </Paper>
      </motion.div>
    </Box>
  );
}
