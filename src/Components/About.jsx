import React from "react";
import myImage from "../assets/about.png";

const About = () => {
  return (
    <section
      id="about"
      className=" bg-slate-950 text-white py-16 sm:py-20 px-6 sm:px-10 lg:px-20"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        
        {/* Left side - Profile Image */}
        <div className="flex justify-center md:justify-start">
          <img
            src={myImage}
            alt="Muhammad Rehan"
            className="w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full shadow-2xl hover:scale-105 transition-all shadow-slate-500 object-cover"
          />
        </div>

        {/* Right side - About Content */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 text-white">
            About Me
          </h2>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-6">
            I am Muhammad Rehan, a frontend developer and a student of ICS (1st year).
            I have skills in{" "}
            <span className="text-white font-semibold">HTML, CSS, JavaScript, Tailwind CSS</span>, 
            and <span className="text-white font-semibold">React.js</span>. 
            I enjoy creating modern and responsive websites that are easy to use. 
            Currently, I am looking for an internship to improve my skills and gain real-world experience.
          </p>
          <a
            href="/about"
            className="border border-gray-400 text-white hover:bg-slate-900 hover:border-transparent hover:text-white px-6 py-3 rounded-md font-medium transition"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
