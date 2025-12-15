import React from "react";

const LanguageCard = ({ language, selected, onClick }) => {
  return (
    <div
      onClick={() => onClick(language.code)}
      className={`cursor-pointer p-6 rounded-lg shadow-md text-center transition-transform hover:scale-105 ${
        selected ? "bg-blue-600 text-white" : "bg-white text-gray-800"
      }`}
    >
      {language.label}
    </div>
  );
};

export default LanguageCard;
