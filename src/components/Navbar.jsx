import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.jpg"; // your logo

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  return (
    <nav className="w-full bg-white shadow-md py-4 px-6 flex items-center justify-between fixed top-0 left-0 z-50">
      
      {/* Logo + App Name */}
      <div
        onClick={() => navigate("/")}
        className="flex items-center gap-3 cursor-pointer"
      >
        <img
          src={logo}
          alt="Logo"
          className="h-10 w-10 object-contain rounded-full"
        />
        <h1 className="text-2xl font-bold text-blue-700 hover:text-blue-900 transition">
          TutorPlus AI
        </h1>
      </div>

      {/* Right Side Buttons */}
      <div className="flex items-center gap-4">
        {!user ? (
          <>
            <button
              onClick={() => navigate("/login")}
              className="text-blue-700 font-medium hover:text-blue-900 transition"
            >
              Login
            </button>

            <button
              onClick={() => navigate("/register")}
              className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition"
            >
              Register
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => navigate("/dashboard")}
              className="text-blue-700 font-medium hover:text-blue-900 transition"
            >
              Dashboard
            </button>

            <button
              onClick={onLogout}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
