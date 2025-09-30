import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950 border-b border-gray-400 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-xl font-extrabold text-white flex gap-1">
          <Link to="/" className="flex items-center">
            <span className="text-white text-xl font-bold">&lt;/&gt;</span>
            MuhammadRehan
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-white">
          <Link to="/" className="hover:bg-slate-900 py-2 px-3 rounded-full">Home</Link>
          <Link to="/about" className="hover:bg-slate-900 py-2 px-3 rounded-full">About</Link>
          <Link to="/projects" className="hover:bg-slate-900 py-2 px-3 rounded-full">Projects</Link>
          <Link to="/contact" className="hover:bg-slate-900 py-2 px-3 rounded-full">Contact</Link>
        </div>

        {/* Resume Button */}
        <a
          href="/resume.pdf"
          download
          className="hidden md:inline-block border border-gray-400 text-white px-4 py-2 rounded-md hover:bg-slate-900 hover:border-transparent transition"
        >
          Resume
        </a>

        {/* Mobile Menu Button */}
        <button 
          onClick={toggleMenu} 
          className="md:hidden text-white text-2xl focus:outline-none"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-950 px-6 py-6 space-y-4 border-t border-gray-700">
          <Link onClick={toggleMenu} to="/" className="block text-white hover:bg-slate-900 py-2 px-3 rounded-md">Home</Link>
          <Link onClick={toggleMenu} to="/about" className="block text-white hover:bg-slate-900 py-2 px-3 rounded-md">About</Link>
          <Link onClick={toggleMenu} to="/projects" className="block text-white hover:bg-slate-900 py-2 px-3 rounded-md">Projects</Link>
          <Link onClick={toggleMenu} to="/contact" className="block text-white hover:bg-slate-900 py-2 px-3 rounded-md">Contact</Link>
          <a
            href="/resume.pdf"
            download
            className="block mt-4 border border-gray-400 text-white px-4 py-2 rounded-md hover:bg-slate-900 hover:border-transparent transition"
          >
            Resume
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
