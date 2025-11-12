import React from "react";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-1 py-4"
        
      >
        {/* Logo */}
        <img src={logo} alt="Logo" className="w-32 sm:w-36 cursor-pointer" onClick={() => navigate("/")}/>

        {/* My Booking Button */}
       <div>
        <button className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-transform duration-300"
        onClick={() => navigate("/my-bookings")}
        >
          My Booking
        </button>
        {/**dropdown menu patient doctor */}
          
       </div>
      </div>
    </nav>
  );
};

export default Navbar;
