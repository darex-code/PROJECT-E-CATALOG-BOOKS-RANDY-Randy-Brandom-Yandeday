import React, { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "../../CSS/Login.css"; // Gunakan CSS yang sama dengan login

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Password dan konfirmasi password tidak sama!");
      return;
    }

    setLoading(true);

    try {
      await API.post("/register", {
        name,
        email,
        password,
        password_confirmation: confirmPassword,
      });

      alert("Registrasi berhasil! Silakan login.");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Registrasi gagal!");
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
          <h2 className="login-title">Buat Akun Baru</h2>
          <p className="login-subtitle">Isi data di bawah ini untuk mendaftar</p>

          <form onSubmit={handleRegister} className="login-form">
            <div className="form-group">
              <label>Nama Lengkap</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                disabled={loading}
                placeholder="John Smith"
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                placeholder="you@example.com"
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

            <div className="form-group">
              <label>Konfirmasi Kata Sandi</label>
              <div className="password-wrapper">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  disabled={loading}
                  placeholder="••••••••"
                />
                <span
                  className="toggle-password"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-submit">
              {loading ? "Membuat akun..." : "Daftar"}
            </button>
          </form>

          <p className="login-footer">
            Sudah punya akun?{" "}
            <a href="/login" className="link">
              Masuk di sini
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
