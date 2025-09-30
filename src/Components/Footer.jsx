import React from "react";
import { FaFacebookF, FaLinkedinIn, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-gray-300 pt-12 pb-6">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center md:text-left">
        
        {/* Column 1 - Logo */}
        <div>
          <h1 className="text-2xl font-extrabold text-white mb-4">
            <b>&#60;&#47;&#62;</b> MuhammadRehan
          </h1>
          <p className="text-gray-400">
            Frontend Developer passionate about creating modern and responsive websites.
          </p>
        </div>

        {/* Column 2 - Quick Links */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/about" className="hover:text-white">About</a></li>
            <li><a href="/projects" className="hover:text-white">Projects</a></li>
            <li><a href="/contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Column 3 - Contact Info */}
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Contact</h2>
          <p className="mb-2">📞 +92 347-1098310</p>
          <p className="mb-2">📍 KPK, Pakistan</p>
          <p className="mb-4">✉️ muhammadrehan.network12@email.com</p>
          
          <div className="flex justify-center md:justify-start gap-4">
            <a href="#" className="text-gray-400 hover:text-white text-lg"><FaFacebookF /></a>
            <a href="#" className="text-gray-400 hover:text-white text-lg"><FaLinkedinIn /></a>
            <a href="#" className="text-gray-400 hover:text-white text-lg"><FaGithub /></a>
          </div>
        </div>
      </div>

      {/* Copyright Row */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
        © 2025 Muhammad Rehan. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
