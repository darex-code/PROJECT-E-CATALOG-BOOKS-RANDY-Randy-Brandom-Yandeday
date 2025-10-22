import React, { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "../../CSS/Login.css";
import TextPressure from "./Presure";

function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      const response = await API.post("/login", { email, password });
      const token = response.data.token || response.data.access_token;
      if (!token) throw new Error("Token tidak ditemukan");

      localStorage.setItem("token", token);
      if (response.data.user) {
        localStorage.setItem("user", JSON.stringify(response.data.user));
      }

      navigate("/home");
      if (onLoginSuccess) onLoginSuccess();
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Email atau password salah!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Header */}
      <header className="login-header">
        <img src="./images/Logo2.png" alt="Logo" className="login-logo" />
      </header>

      {/* Main Container */}
      <div className="main-container">
        {/* Left Side */}
        <div className="left-side">
        </div>
    
        {/* Right Side */}
        <div className="login-card">

          <h2 className="login-title">Masuk ke Akun Anda</h2>
          <p className="login-subtitle">Masukkan kredensial Anda untuk melanjutkan</p>
        
          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label>Email atau Username</label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                placeholder="johnsmith007"
              />
            </div>

            <div className="form-group">
              <label>Kata Sandi</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                  placeholder="••••••••"
                />
                <span
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>

            <div className="forgot-password">
              <a href="/forgot-password" className="link">Lupa kata sandi?</a>
            </div>

            {errorMessage && <p className="error-text">{errorMessage}</p>}

            <button type="submit" disabled={loading} className="btn-submit">
              {loading ? "Sedang masuk..." : "Masuk"}
            </button>
          </form>
          <p className="login-footer">
            Baru di sini? <a href="/register" className="link">Buat Akun</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
