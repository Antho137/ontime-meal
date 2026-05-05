import React from "react";
import { Link, NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Header = () => {

  return (
    <nav className="bg-gradient-to-r from-green-500 to-orange-400 w-full fixed top-0 z-10 p-4 md:px-10">
      <div className="flex flex justify-center items-center gap-10 sm:gap-20">
        <div className="flex flex justify-between items-center gap-0.5">
          <img src="./logo.jpg" alt="Logo" className="rounded-lg" />
          <div className="text-white text-2xl md:text-3xl">
            <Link to="/">Ontime Meal</Link> 
          </div>         
        </div>        
        <div>
          <button
            className="w-30 bg-orange-600 text-white pb-1 rounded-xl"
          >
            <Link to="/menu">Order now</Link>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
