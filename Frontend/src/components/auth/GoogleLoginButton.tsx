import { GoogleLogin } from "@react-oauth/google";
import toast from "react-hot-toast";
import { Box, Typography, alpha, useTheme } from "@mui/material";
import { useAuth } from "../../context/AuthContext";

export default function GoogleLoginButton() {
  const { loginWithGoogle } = useAuth();
  const theme = useTheme();
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  const isLocalhost =
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1");

  if (!clientId || clientId === "your-google-client-id") {
    return (
      <Typography variant="caption" color="text.secondary" textAlign="center" display="block">
        Google sign-in is not configured for this environment.
      </Typography>
    );
  }

  return (
    <Box>
      <GoogleLogin
        onSuccess={async (credentialResponse) => {
          try {
            if (!credentialResponse.credential) {
              throw new Error("Google credential missing");
            }
            await loginWithGoogle(credentialResponse.credential);
            toast.success("Login successful");
          } catch {
            toast.error("Google login failed");
          }
        }}
        onError={() => {
          toast.error(
            isLocalhost
              ? "Google login failed. Add http://localhost:5173 to Authorized JavaScript origins in Google Cloud Console."
              : "Google login failed",
          );
        }}
        theme={theme.palette.mode === "dark" ? "filled_black" : "outline"}
        size="large"
        width="100%"
        text="continue_with"
      />
      {isLocalhost && (
        <Typography
          variant="caption"
          color="text.disabled"
          sx={{
            display: "block",
            textAlign: "center",
            mt: 1,
            px: 1,
            lineHeight: 1.5,
          }}
        >
          Google requires{" "}
          <Box component="span" sx={{ color: alpha(theme.palette.primary.main, 0.8) }}>
            localhost:5173
          </Box>{" "}
          in your OAuth client's authorized origins.
        </Typography>
      )}
    </Box>
  );
}
