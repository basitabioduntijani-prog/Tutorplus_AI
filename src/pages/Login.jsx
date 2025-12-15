import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Loader from "../components/Loader";
import { loginUser } from "../services/auth";

export default function Login({ setUser }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  // 🔐 Handle login (REAL API)
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      return setError("Please fill in all fields");
    }

    setLoading(true);

    try {
      const data = await loginUser({ email, password });

      // Store tokens
      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("refresh_token", data.refresh_token);
      localStorage.setItem("token_type", data.token_type);

      // Optional lightweight user object
      const userData = { email };
      localStorage.setItem("tutorplus_user", JSON.stringify(userData));
      setUser?.(userData);

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  // 🟡 Forgot password (UI only for now)
  const handleForgot = (e) => {
    e.preventDefault();
    if (!email) return alert("Please enter your email");

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1000);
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
        {!forgotMode ? (
          <>
            <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
              Login
            </h1>

            {error && (
              <p className="text-red-500 text-center mb-4">{error}</p>
            )}

            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              <motion.input
                type="email"
                placeholder="Email"
                className="border rounded px-3 py-2 outline-none"
                whileFocus={{ scale: 1.02 }}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <motion.input
                type="password"
                placeholder="Password"
                className="border rounded px-3 py-2 outline-none"
                whileFocus={{ scale: 1.02 }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <p
                onClick={() => { setForgotMode(true); setSent(false); }}
                className="text-sm text-blue-600 cursor-pointer hover:underline text-right"
              >
                Forgot Password?
              </p>

              <motion.button
                type="submit"
                className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                whileHover={{ scale: 1.05 }}
              >
                Login
              </motion.button>
            </form>

            <p className="text-center mt-4 text-gray-600">
              Don’t have an account?{" "}
              <span
                onClick={() => navigate("/register")}
                className="text-blue-600 cursor-pointer hover:underline"
              >
                Register
              </span>
            </p>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
              Forgot Password
            </h1>

            {!sent ? (
              <form onSubmit={handleForgot} className="flex flex-col gap-4">
                <motion.input
                  type="email"
                  placeholder="Enter your registered email"
                  className="border rounded px-3 py-2 outline-none"
                  whileFocus={{ scale: 1.02 }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <motion.button
                  type="submit"
                  className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                  whileHover={{ scale: 1.05 }}
                >
                  Send Reset Link
                </motion.button>
              </form>
            ) : (
              <div className="text-center">
                <p className="text-green-600 font-semibold">
                  Password reset link has been sent to your email!
                </p>
                <button
                  onClick={() => { setForgotMode(false); setSent(false); }}
                  className="mt-6 text-blue-600 underline"
                >
                  Back to Login
                </button>
              </div>
            )}
          </>
        )}
      </motion.div>
    </div>
  );
}
