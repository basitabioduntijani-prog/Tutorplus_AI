import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import IntroPage from "./pages/IntroPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import TutorPage from "./pages/TutorPage";

import { getToken, verifyToken, removeToken } from "./services/api";

// ---------------- PROTECTED ROUTE ----------------
const ProtectedRoute = ({ children }) => {
  const token = getToken();
  return token ? children : <Navigate to="/login" replace />;
};

export default function App() {
  const [authChecked, setAuthChecked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // 🔐 Verify token on app load
  useEffect(() => {
    const checkAuth = async () => {
      const token = getToken();
      if (!token) {
        setAuthChecked(true);
        return;
      }

      try {
        await verifyToken();
        setIsAuthenticated(true);
      } catch {
        removeToken();
        setIsAuthenticated(false);
      } finally {
        setAuthChecked(true);
      }
    };

    checkAuth();
  }, []);

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg">
        Loading Tutorplus AI...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar only when authenticated */}
      {isAuthenticated && <Navbar />}

      <Routes>
        {/* INTRO */}
        <Route
          path="/"
          element={
            isAuthenticated ? <Navigate to="/dashboard" replace /> : <IntroPage />
          }
        />

        {/* AUTH */}
        <Route
          path="/login"
          element={
            isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />
          }
        />
        <Route
          path="/register"
          element={
            isAuthenticated ? <Navigate to="/dashboard" replace /> : <Register />
          }
        />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* TUTOR */}
        <Route
          path="/tutor"
          element={
            <ProtectedRoute>
              <TutorPage />
            </ProtectedRoute>
          }
        />

        {/* 404 */}
        <Route
          path="*"
          element={
            <div className="flex items-center justify-center min-h-screen text-2xl text-gray-700">
              Page Not Found
            </div>
          }
        />
      </Routes>
    </div>
  );
}
