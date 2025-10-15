import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import FamilyTree from "./pages/FamilyTree";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {
  return (
    <Routes>
      {/* Trang mặc định chuyển về /login */}
      <Route path="/" element={<Navigate to="/login" />} />

      {/* Trang đăng nhập */}
      <Route path="/login" element={<Login />} />

      {/* Trang đăng ký */}
      <Route path="/register" element={<Register />} />

      {/* Trang FamilyTree */}
      <Route path="/app" element={<FamilyTree />} />

      {/* Trang không tồn tại */}
      <Route path="*" element={<h1 style={{ textAlign: "center", marginTop: "50px" }}>404 - Không tìm thấy trang</h1>} />
    </Routes>
  );
}
