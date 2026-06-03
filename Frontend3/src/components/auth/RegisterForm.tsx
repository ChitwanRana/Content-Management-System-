import { Box, Button, Stack, TextField, Typography } from "@mui/material";

import { Formik } from "formik";
import * as Yup from "yup";

import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import { authApi } from "../../api/authApi";

const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),

  email: Yup.string().email("Invalid email").required("Email is required"),

  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
});

export default function RegisterForm() {
  const navigate = useNavigate();

  return (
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

          toast.success("OTP sent successfully");

       navigate(
  `/auth/verify-otp?email=${encodeURIComponent(
    values.email
  )}`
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
        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={3}>
            <Typography variant="h4" sx={{ textAlign: "center" }}>
              Register
            </Typography>

            <TextField
              label="Name"
              name="name"
              value={values.name}
              onChange={handleChange}
              error={touched.name && Boolean(errors.name)}
              helperText={touched.name ? errors.name : ""}
              fullWidth
            />

            <TextField
              label="Email"
              name="email"
              value={values.email}
              onChange={handleChange}
              error={touched.email && Boolean(errors.email)}
              helperText={touched.email ? errors.email : ""}
              fullWidth
            />

            <TextField
              label="Password"
              type="password"
              name="password"
              value={values.password}
              onChange={handleChange}
              error={touched.password && Boolean(errors.password)}
              helperText={touched.password ? errors.password : ""}
              fullWidth
            />

            <Button
              variant="contained"
              type="submit"
              disabled={isSubmitting}
              fullWidth
            >
              Register
            </Button>
          </Stack>
        </Box>
      )}
    </Formik>
  );
}
