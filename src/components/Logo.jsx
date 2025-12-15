import React from "react";
import logo from "../assets/logo.jpg";

export default function Logo({ size = 50 }) {
  return (
    <img
      src={logo}
      alt="TutorPlus Logo"
      style={{ width: size, height: size }}
      className="rounded-full object-cover"
    />
  );
}
