import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Membership from "./pages/Membership";
import Schedule from "./pages/Schedule";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {
  // 👇 Get logged-in user from localStorage
  const storedUser = JSON.parse(localStorage.getItem("user"));
  // Handle both _id (MongoDB) and id (other backends)
  const currentUserId = storedUser?._id || storedUser?.id || null;

  return (
    <Router>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/membership" element={<Membership />} />
          <Route
            path="/schedule"
            element={<Schedule currentUserId={currentUserId} />}
          />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} Gym Website
      </footer>
    </Router>
  );
}
