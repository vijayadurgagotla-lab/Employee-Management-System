
import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContex.jsx";
import logo from "../assets/ashoka-automonus-logo.png";
import bgImage from "../assets/ashoka.jpg";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      if (response.data.success) {
        login(response.data.user, response.data.token);
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("role", response.data.user.role);

        const role = response.data.user.role;
        if (role === "admin") {
          navigate("/admin-dashboard");
        } else {
          navigate("/employee-dashboard");
        }
      }
    } catch (error) {
      console.log(error);
      if (error.response) {
        const msg = error.response.data?.error || error.response.data?.message || "Login failed. Please try again";
        setError(msg);
      } else if (error.request) {
        setError("No response from server. Check backend connection.");
      } else {
        setError("Something went wrong. Try again.");
      }
    }
  };

  return (
    <div className="login-page">

      {/* LEFT: Ashoka building image — no text, no overlay */}
      <div
        className="login-left"
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      {/* RIGHT: White login panel */}
      <div className="login-right">
        <div className="login-card">

          {/* Logo + Title at the top */}
          <div className="login-brand">
            <img src={logo} alt="Ashoka Logo" className="login-logo" />
            <h1 className="title">Ashoka Employee Management System</h1>
          </div>

          <div className="brand-divider" />

          <h2 className="login-heading">Welcome Back</h2>
          <p className="login-sub">Sign in to continue</p>

          {error && <p className="text-error">{error}</p>}

          <form onSubmit={handleSubmit}>
            <div className="input-box">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-box">
              <label>Password</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="******"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <span
                  className="eye-icon"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ cursor: "pointer" }}
                >
                  {showPassword ? "🙈" : "👁️"}
                </span>
              </div>
            </div>

            <div className="extra-options">
              <label className="remember">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <a href="#" className="forgot-link">
                Forgot password?
              </a>
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>
          </form>

        </div>
      </div>

    </div>
  );
};

export default Login;