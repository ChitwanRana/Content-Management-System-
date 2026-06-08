import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  Divider,
  Stack,
  TextField,
  Typography,
  useTheme,
  alpha,
  InputAdornment,
  IconButton,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
} from "@mui/icons-material";

import { Formik } from "formik";
import * as Yup from "yup";

import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

import { useAuth } from "../../context/AuthContext";

import GoogleLoginButton from "./GoogleLoginButton";

interface LoginFormProps {
  adminOnly?: boolean;
}

const validationSchema = Yup.object({
  email: Yup.string().email("Enter a valid email address").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

export default function LoginForm({ adminOnly = false }: LoginFormProps) {
  const navigate = useNavigate();
  const theme = useTheme();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Formik
      initialValues={{ email: "", password: "" }}
      validationSchema={validationSchema}
      onSubmit={async (values, { setSubmitting }) => {
        try {
          const currentUser = await login(values.email, values.password);
          const role = currentUser.role;

          if (adminOnly && role !== "admin") {
            toast.error("Admin access only");
            return;
          }

          const redirectPath = role === "admin" ? "/admin/dashboard" : "/app/workspace";
          navigate(redirectPath);
          toast.success("Welcome back!");
        } catch (error: any) {
          console.error("LOGIN ERROR", error);
          toast.error(
            error?.response?.data?.detail ||
              error?.response?.data?.error?.message ||
              "Login failed. Please try again."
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
        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={3}>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Box sx={{ textAlign: "center", mb: 3 }}>
                <Typography
                  variant="h3"
                  fontWeight={800}
                  sx={{
                    background: theme.customGradients.primary,
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    mb: 1,
                  }}
                >
                  {adminOnly ? "Admin Portal" : "Welcome Back"}
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                >
                  {adminOnly
                    ? "Sign in with administrative credentials"
                    : "Continue your journey with us"}
                </Typography>
              </Box>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <TextField
                label="Email Address"
                name="email"
                type="email"
                fullWidth
                value={values.email}
                onChange={handleChange}
                error={touched.email && Boolean(errors.email)}
                helperText={touched.email ? errors.email : ""}
                placeholder="name@company.com"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email color="action" />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    transition: "all 0.3s ease",
                    "&:hover": {
                      boxShadow: `0 4px 12px ${alpha(
                        theme.palette.primary.main,
                        0.15
                      )}`,
                    },
                    "&.Mui-focused": {
                      boxShadow: `0 4px 12px ${alpha(
                        theme.palette.primary.main,
                        0.2
                      )}`,
                    },
                  },
                }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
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
                placeholder="••••••••"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        size="small"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    transition: "all 0.3s ease",
                    "&:hover": {
                      boxShadow: `0 4px 12px ${alpha(
                        theme.palette.primary.main,
                        0.15
                      )}`,
                    },
                    "&.Mui-focused": {
                      boxShadow: `0 4px 12px ${alpha(
                        theme.palette.primary.main,
                        0.2
                      )}`,
                    },
                  },
                }}
              />
            </motion.div>

            <AnimatePresence>
              {!adminOnly && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                    <Button
                      onClick={() => navigate("/auth/forgot-password")}
                      size="small"
                      sx={{
                        textTransform: "none",
                        fontWeight: 500,
                        fontSize: "0.875rem",
                      }}
                    >
                      Forgot password?
                    </Button>
                  </Box>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={isSubmitting}
                fullWidth
                sx={{
                  py: 1.5,
                  fontSize: "1rem",
                  fontWeight: 700,
                  background: theme.customGradients.primary,
                  backgroundSize: "200% 200%",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: `0 8px 24px ${alpha(
                      theme.palette.primary.main,
                      0.4
                    )}`,
                    backgroundPosition: "100% 100%",
                  },
                  "&:active": {
                    transform: "translateY(0)",
                  },
                }}
              >
                {isSubmitting ? "Signing in..." : "Sign In"}
              </Button>
            </motion.div>

            {!adminOnly && (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  <Divider sx={{ my: 1 }}>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ px: 2 }}
                    >
                      or continue with
                    </Typography>
                  </Divider>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                >
                  <GoogleLoginButton />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                >
                  <Box sx={{ textAlign: "center", mt: 2 }}>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      display="inline"
                    >
                      Don't have an account?{" "}
                    </Typography>
                    <Button
                      onClick={() => navigate("/auth/register")}
                      sx={{
                        textTransform: "none",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        p: 0,
                        minWidth: "auto",
                        "&:hover": {
                          background: "transparent",
                        },
                      }}
                    >
                      Create account
                    </Button>
                  </Box>
                </motion.div>
              </>
            )}
          </Stack>
        </Box>
      )}
    </Formik>
  );
}
