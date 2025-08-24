import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const baseButtonStyle =
    "px-5 py-2 rounded-full font-medium transition transform duration-300 ease-in-out shadow hover:shadow-lg hover:scale-105";

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Schedule", path: "/schedule" },
    { name: "Membership", path: "/membership" },
    { name: "Contact", path: "/contact" },
    { name: "Login", path: "/login" },
    { name: "Register", path: "/register" },
  ];

  const getButtonColors = (name) => {
    switch (name) {
      case "Home":
      case "Schedule":
      case "Membership":
      case "Contact":
        return "bg-gray-200 text-gray-900 hover:bg-gradient-to-r hover:from-purple-400 hover:via-pink-400 hover:to-red-400";
      case "Login":
        return "bg-blue-400 text-white hover:bg-blue-500";
      case "Register":
        return "bg-green-400 text-white hover:bg-green-500";
      default:
        return "";
    }
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-sm bg-white px-6 py-4 shadow-md transition-colors duration-500">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold">FitTrack</div>

        {/* Desktop Links (Only on md and up) */}
        <div className="hidden md:flex space-x-4 items-center">
          {navItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className={`${baseButtonStyle} ${getButtonColors(item.name)}`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Mobile Hamburger (Only on small screens) */}
        <div className="flex md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-3xl focus:outline-none"
          >
            {isOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-3 flex flex-col space-y-3 p-3 rounded-lg bg-gray-100 text-gray-900 transition-colors duration-300">
          {navItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className={`${baseButtonStyle} ${getButtonColors(item.name)} text-center`}
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
