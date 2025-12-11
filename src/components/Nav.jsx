import React, { useEffect, useState } from "react";
import logo from "../assets/logo.jpg";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const navItems = ["Home", "Services", "Gallery", "BookNow", "Reviews", "Contact"];

  // Add slight background on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30); // Adjust threshold for effect
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/80 backdrop-blur-md shadow-lg"
          : "bg-transparent backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div>
          <a href="#home">
            <img src={logo} alt="Logo" className="w-24 h-24 object-contain" />
          </a>
        </div>

        {/* Navigation Items */}
        <div className="hidden md:flex items-center space-x-8 font-medium text-white">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative hover:text-purple-400 transition-colors before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-[2px] before:bg-purple-400 before:transition-all hover:before:w-full"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Hamburger for Mobile */}
        <div className="md:hidden">
          <button className="text-white focus:outline-none">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
