// src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import UserPhoneLogin from "./components/UserPhoneLogin";
import UserHome from "./components/UserHome";
import OwnerLogin from "./components/OwnerLogin";
import OwnerDashboard from "./components/OwnerDashboard";

const App = () => {
  return (
    <Routes>
      {/* Landing page */}
      <Route path="/" element={<LandingPage />} />

      {/* User routes */}
      <Route path="/login" element={<UserPhoneLogin />} />
      <Route path="/user" element={<UserHome />} />

      {/* Owner routes */}
      <Route path="/owner-login" element={<OwnerLogin />} />
      <Route path="/owner" element={<OwnerDashboard />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
