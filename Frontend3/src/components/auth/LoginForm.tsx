import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { Formik } from "formik";
import * as Yup from "yup";

import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";

import GoogleLoginButton from "./GoogleLoginButton";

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

  return (
    <Formik
      initialValues={{
        email: "",
        password: "",
      }}
      validationSchema={validationSchema}
      onSubmit={async (values, { setSubmitting }) => {
        try {
          console.log("STEP 1");

          const currentUser = await login(values.email, values.password);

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
              "Login failed",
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
            <Typography
              variant="h4"
              sx={{
                textAlign: "center",
              }}
            >
              {adminOnly ? "Admin Login" : "Login"}
            </Typography>

            <TextField
              label="Email"
              name="email"
              fullWidth
              value={values.email}
              onChange={handleChange}
              error={touched.email && Boolean(errors.email)}
              helperText={touched.email ? errors.email : ""}
            />

            <TextField
              label="Password"
              name="password"
              type="password"
              autoComplete="current-password"
              fullWidth
              value={values.password}
              onChange={handleChange}
              error={touched.password && Boolean(errors.password)}
              helperText={touched.password ? errors.password : ""}
            />

            <Button type="submit" variant="contained" disabled={isSubmitting}>
              Login
            </Button>

            {!adminOnly && (
              <>
                <Divider>OR</Divider>

                <GoogleLoginButton />

                <Button onClick={() => navigate("/auth/register")}>
                  Create Account
                </Button>

                <Button onClick={() => navigate("/auth/forgot-password")}>
                  Forgot Password
                </Button>
              </>
            )}
          </Stack>
        </Box>
      )}
    </Formik>
  );
}
