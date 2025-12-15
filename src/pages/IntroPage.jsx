import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import tutorBg from "../assets/tutor.jpg"; // Make sure your image is here

export default function IntroPage() {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex justify-center items-center relative"
      style={{ backgroundImage: `url(${tutorBg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      <motion.div
        className="relative z-10 text-center text-white px-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-5xl font-bold mb-6">Welcome to TutorPlus AI</h1>
        <p className="text-xl mb-8">Learn faster. Track your progress. Achieve more.</p>

        <motion.button
          onClick={() => navigate("/register")}
          className="bg-blue-600 px-6 py-3 rounded-lg text-white text-lg font-semibold hover:bg-blue-700 transition"
          whileHover={{ scale: 1.05 }}
        >
          Get Started
        </motion.button>
      </motion.div>
    </div>
  );
}
