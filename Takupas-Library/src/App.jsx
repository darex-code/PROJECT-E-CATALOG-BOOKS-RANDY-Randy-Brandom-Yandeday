import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./services/page/login.jsx";
import Home from "./services/page/Home.jsx";
import Register from "./services/page/register.jsx";
import AdminPanel from "./services/page/adminpanel.jsx";
// import ForgotPassword from './services/page/ForgotPassword'; // ⬅️ TAMBAHKAN INI
// import ResetPassword from './services/page/ResetPassword'; 


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
         <Route path="/admin" element={<AdminPanel />} />

        {/* <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
