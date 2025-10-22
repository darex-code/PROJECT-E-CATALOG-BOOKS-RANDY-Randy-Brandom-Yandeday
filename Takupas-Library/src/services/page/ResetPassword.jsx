// import React, { useState } from "react";
// import API from "../api/api";
// import { useNavigate } from "react-router-dom";
// import "../../CSS/Login.css";

// function ForgotPassword() {
//   const [email, setEmail] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     setMessage("");

//     try {
//       await API.post("/forgot-password", { email });
//       setMessage("Link reset password telah dikirim ke email Anda!");
//       setEmail("");
//     } catch (error) {
//       setError(error.response?.data?.message || "Terjadi kesalahan. Coba lagi.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <header className="login-header">
//         <img src="./images/Logo2.png" alt="Logo" className="logo" />
//       </header>
//       <div className="login-container">
//         <div className="login-card">
//           <h1 className="login-title">Lupa Password</h1>
//           <p className="login-subtitle">Masukkan email untuk reset password</p>

//           <form onSubmit={handleSubmit} className="login-form">
//             <div className="form-group">
//               <label>Email Address</label>
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//                 disabled={loading}
//                 placeholder="you@example.com"
//               />
//             </div>

//             {message && (
//               <p className="success-text">{message}</p>
//             )}

//             {error && (
//               <p className="error-text">{error}</p>
//             )}

//             <button type="submit" disabled={loading} className="btn-submit">
//               {loading ? "Mengirim..." : "Kirim Link Reset"}
//             </button>
//           </form>

//           <p className="login-footer">
//             Ingat password? <a href="/login">Sign in</a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ForgotPassword;