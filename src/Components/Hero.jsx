import React from "react";
import myImage from "../assets/profile.png";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-r from-slate-950 via-slate-950 to-slate-950 text-white px-6 sm:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Left Side */}
        <div className="text-center md:text-left">
          <h1 className="text-2xl sm:text-3xl md:text-6xl font-bold mb-4 sm:mb-6">
            Hello, Myself Muhammad Rehan
          </h1>
          <p className="text-base sm:text-lg md:text-2xl text-white font-medium mb-6 sm:mb-8">
            I am a frontend developer with skills in HTML, CSS, JavaScript,
            Tailwind CSS and React.js{" "}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="/project"
              className="bg-slate-900 hover:bg-slate-950 border border-transparent hover:border-gray-400 text-white px-6 py-3 rounded-md font-medium transition text-center"
            >
              View Projects
            </a>
            <a
              href="/contact"
              className="border border-gray-400 text-white hover:bg-slate-900 hover:border-transparent hover:text-white px-6 py-3 rounded-md font-medium transition text-center"
            >
              Contact
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center md:justify-end">
          <img
            src={myImage}
            alt="Muhammad Rehan"
            className="w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full shadow-2xl shadow-slate-500 object-cover hover:scale-105 transition-all"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
