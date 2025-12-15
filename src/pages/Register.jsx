// src/pages/Register.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Loader from "../components/Loader";
import { registerUser } from "../services/auth";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    username: "",
    full_name: "",
    preferred_language: "en",
    phone_number: "",
    school_name: "",
    grade_level: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const passwordsMatch = form.password === form.confirmPassword;

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    // Basic validations
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      return setError("Please enter a valid email address");
    }

    if (form.password.length < 6) {
      return setError("Password must be at least 6 characters");
    }

    if (!passwordsMatch) {
      return setError("Passwords do not match");
    }

    setLoading(true);

    try {
      const payload = {
        email: form.email,
        username: form.username,
        full_name: form.full_name,
        preferred_language: form.preferred_language,
        phone_number: form.phone_number,
        school_name: form.school_name,
        grade_level: form.grade_level,
        password: form.password,
      };

      console.log("Register payload:", payload); // Debug

      await registerUser(payload);

      alert("Account created successfully! Please log in.");
      navigate("/login");
    } catch (err) {
      setError(err.message); // Interceptor ensures readable message
      console.error("Registration error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-400 to-indigo-600 px-4 relative">
      {loading && (
        <div className="absolute inset-0 bg-black/40 flex justify-center items-center z-50">
          <Loader />
        </div>
      )}

      <motion.div
        className="bg-white p-10 rounded-xl shadow-2xl w-full max-w-md"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Register
        </h1>

        {error && <p className="text-red-500 text-center mb-3">{error}</p>}

        <form onSubmit={handleRegister} className="flex flex-col gap-3">
          {[
            ["email", "Email", "email"],
            ["username", "Username"],
            ["full_name", "Full Name"],
            ["phone_number", "Phone Number", "tel"],
            ["school_name", "School Name"],
            ["grade_level", "Grade Level"],
          ].map(([name, label, type = "text"]) => (
            <motion.input
              key={name}
              type={type}
              name={name}
              placeholder={label}
              className="border rounded px-3 py-2"
              whileFocus={{ scale: 1.02 }}
              value={form[name]}
              onChange={handleChange}
              required
              autoComplete={name}
              inputMode={name === "phone_number" ? "tel" : undefined}
            />
          ))}

          <select
            name="preferred_language"
            value={form.preferred_language}
            onChange={handleChange}
            className="border rounded px-3 py-2"
          >
            <option value="en">English</option>
            <option value="yo">Yoruba</option>
            <option value="ha">Hausa</option>
            <option value="ig">Igbo</option>
          </select>

          <motion.input
            type="password"
            name="password"
            placeholder="Password"
            className="border rounded px-3 py-2"
            whileFocus={{ scale: 1.02 }}
            value={form.password}
            onChange={handleChange}
            required
            autoComplete="new-password"
          />

          <motion.input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            className="border rounded px-3 py-2"
            whileFocus={{ scale: 1.02 }}
            value={form.confirmPassword}
            onChange={handleChange}
            required
            autoComplete="new-password"
          />

          {!passwordsMatch && form.confirmPassword && (
            <p className="text-red-500 text-sm">Passwords do not match</p>
          )}

          <motion.button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 mt-2"
            whileHover={{ scale: 1.05 }}
          >
            Register
          </motion.button>
        </form>

        <p className="text-center mt-4 text-gray-600">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-600 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </motion.div>
    </div>
  );
}
