import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { initGoogle } from "../utils/google";

const Login = () => {
  const { login, googleLogin } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

useEffect(() => {
  const checkGoogle = setInterval(() => {
    if (window.google) {
      initGoogle(async (token) => {
        await googleLogin(token);
        window.location.href = "/";
      });

      clearInterval(checkGoogle);
    }
  }, 500);

  return () => clearInterval(checkGoogle);
}, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      await login(form);
      window.location.href = "/";
    } catch (err: any) {
      alert(err.response?.data?.detail || "Login failed");
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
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

        <button type="submit">Login</button>
      </form>

      <div id="googleBtn"></div>
    </div>
  );
};

export default Login;