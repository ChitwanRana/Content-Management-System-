import { GoogleLogin } from "@react-oauth/google";
import toast from "react-hot-toast";

import { useAuth } from "../../context/AuthContext";

export default function GoogleLoginButton() {
  const { loginWithGoogle } = useAuth();

  return (
    <GoogleLogin
      onSuccess={async (credentialResponse) => {
        try {
          if (!credentialResponse.credential) {
            throw new Error("Google credential missing");
          }

          await loginWithGoogle(
            credentialResponse.credential
          );

          toast.success("Login successful");
        } catch (error) {
          toast.error("Google login failed");
        }
      }}
      onError={() => {
        toast.error("Google login failed");
      }}
    />
  );
}