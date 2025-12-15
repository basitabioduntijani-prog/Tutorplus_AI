// src/pages/Dashboard.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import Navbar from "../components/Navbar";
import AnimatedWrapper from "../components/AnimatedWrapper";
import { subjects } from "../data/progressData";
import { lessonsData } from "../data/lessonsData";
import { loadProgress, getCompletionPercentage } from "../utils/progressUtils";

export default function Dashboard({ user, setUser }) {
  const navigate = useNavigate();
  const [language, setLanguage] = useState("english");
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]?.id || "");
  const [progressData, setProgressData] = useState({});

  useEffect(() => {
    setProgressData(loadProgress());
  }, []);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("tutorplus_user");
    navigate("/login");
  };

  const handleGoToTutor = () => {
    if (!selectedSubject) return;
    navigate("/tutor", { state: { language, subject: selectedSubject } });
  };

  return (
    <>
      {/* Navbar */}
      <Navbar user={user} onLogout={handleLogout} />

      <AnimatedWrapper>
        <div className="min-h-screen bg-gray-50 px-6 py-10 pt-24">
          {/* Greeting */}
          <h1 className="text-3xl font-bold mb-4">
            Welcome back, {user?.email?.split("@")[0] || "Student"} 👋
          </h1>
          <p className="text-gray-600 mb-6">
            Select your language and subject to continue.
          </p>

          {/* Language Selector */}
          <div className="mb-6 w-full max-w-sm">
            <label className="font-semibold mb-1 block">Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full border px-3 py-2 rounded"
            >
              <option value="english">English</option>
              <option value="yoruba">Yoruba</option>
              <option value="igbo">Igbo</option>
              <option value="hausa">Hausa</option>
            </select>
          </div>

          {/* Subject Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-6">
            {subjects.map((subj) => {
              const lessonsForSubject = lessonsData[subj.id]?.[language] || [];
              const progressPercent = getCompletionPercentage(
                progressData,
                subj.id,
                language,
                lessonsForSubject
              );

              return (
                <motion.div
                  key={subj.id}
                  onClick={() => setSelectedSubject(subj.id)}
                  className={`cursor-pointer p-6 rounded-xl shadow-md transition-all ${
                    selectedSubject === subj.id
                      ? "bg-blue-600 text-white"
                      : "bg-white hover:shadow-xl"
                  }`}
                  whileHover={{ scale: 1.05 }}
                >
                  <h2 className="text-xl font-bold mb-2">{subj.title}</h2>
                  <p className="text-sm mb-2">Progress: {progressPercent}%</p>
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div
                      className="h-2 bg-blue-500 rounded-full"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Go to Tutor Button */}
          <button
            onClick={handleGoToTutor}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Start Learning
          </button>
        </div>
      </AnimatedWrapper>
    </>
  );
}
