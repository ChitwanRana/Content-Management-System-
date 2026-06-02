import {
  Box,
  Button,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { Formik } from "formik";
import * as Yup from "yup";

import { useLocation, useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import { authApi } from "../../api/authApi";

const validationSchema = Yup.object({
  otp: Yup.string()
    .required("OTP required"),

  newPassword: Yup.string()
    .min(8)
    .required(
      "Password required"
    ),
});

export default function ResetPasswordForm() {
  const navigate = useNavigate();
  const location = useLocation();

  const email =
    location.state?.email ?? "";

  return (
    <Formik
      initialValues={{
        otp: "",
        newPassword: "",
      }}
      validationSchema={validationSchema}
      onSubmit={async (
        values,
        { setSubmitting }
      ) => {
        try {
          await authApi.resetPassword(
            {
              email,
              otp: values.otp,
              new_password:
                values.newPassword,
            }
          );

          toast.success(
            "Password reset successful"
          );

          navigate("/auth/login");
        } catch {
          toast.error(
            "Password reset failed"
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
      }) => (
        <Box
          component="form"
          onSubmit={() =>
            handleSubmit()
          }
        >
          <Stack spacing={3}>
            <Typography
              variant="h4"
              textAlign="center"
            >
              Reset Password
            </Typography>

            <TextField
              label="OTP"
              name="otp"
              value={values.otp}
              onChange={
                handleChange
              }
              error={
                touched.otp &&
                Boolean(
                  errors.otp
                )
              }
              helperText={
                touched.otp
                  ? errors.otp
                  : ""
              }
            />

            <TextField
              label="New Password"
              type="password"
              name="newPassword"
              value={
                values.newPassword
              }
              onChange={
                handleChange
              }
              error={
                touched.newPassword &&
                Boolean(
                  errors.newPassword
                )
              }
              helperText={
                touched.newPassword
                  ? errors.newPassword
                  : ""
              }
            />

            <Button
              variant="contained"
              type="submit"
            >
              Reset Password
            </Button>
          </Stack>
        </Box>
      )}
    </Formik>
  );
}