import { useState } from "react";
import API from "../api/axios";

const Register = () => {
  const [step, setStep] = useState<"register" | "otp">("register");

  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
    role: "author",
  });

  const [otp, setOtp] = useState("");

  // ✅ REGISTER
  const handleRegister = async (e: any) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", form);
      alert("OTP sent to email");
      setStep("otp");
    } catch (err: any) {
      alert(err.response?.data?.detail || "Registration failed");
    }
  };

  // ✅ VERIFY OTP
  const handleVerifyOtp = async (e: any) => {
    e.preventDefault();

    try {
      await API.post("/auth/verify-otp", {
        email: form.email,
        otp,
      });

      alert("Verified successfully ✅");
      window.location.href = "/login";
    } catch (err: any) {
      alert(err.response?.data?.detail || "Invalid OTP");
    }
  };

  // ✅ RESEND OTP
  const handleResendOtp = async () => {
    try {
      await API.post("/auth/resend-otp", {
        email: form.email,
      });

      alert("New OTP sent ✅");
    } catch (err: any) {
      alert(err.response?.data?.detail || "Failed to resend OTP");
    }
  };

  return (
    <div>
      <h2>Register</h2>

      {/* ✅ STEP 1: REGISTER */}
      {step === "register" && (
        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Name"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button type="submit">Register</button>
        </form>
      )}

      {/* ✅ STEP 2: OTP */}
      {step === "otp" && (
        <form onSubmit={handleVerifyOtp}>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />

          <button type="submit">Verify OTP</button>

          <button type="button" onClick={handleResendOtp}>
            Resend OTP
          </button>
        </form>
      )}
    </div>
  );
};

export default Register;
