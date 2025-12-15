// src/components/SubjectCard.jsx
import React from "react";
import { motion } from "framer-motion";

export default function SubjectCard({ subject, progress, onClick }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-white p-6 rounded-xl shadow-md cursor-pointer transition-colors hover:shadow-xl"
      onClick={onClick}
    >
      <h2 className="text-xl font-semibold mb-2">{subject.title}</h2>
      <p className="text-gray-500 mb-4">Level: {subject.level}</p>
      <div className="w-full h-2 bg-gray-200 rounded-full">
        <div
          className="h-2 bg-blue-600 rounded-full"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="text-sm text-gray-600 mt-2">{progress}% Completed</p>
    </motion.div>
  );
}
