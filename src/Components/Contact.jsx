import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub } from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-slate-950 text-white py-20 px-6 sm:px-10 lg:px-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl mt-8 sm:text-4xl font-bold text-center mb-12">
          Get in Touch
        </h2>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Left Side - Contact Info */}
          <div className="space-y-6 mt-2">
            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-gray-400 text-xl" />
              <p>+92 347-1098310</p>
            </div>
            <div className="flex items-center gap-4">
              <FaEnvelope className="text-gray-400 text-xl" />
              <p>muhammadrehan.network12@email.com</p>
            </div>
            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-gray-400 text-xl" />
              <p>KPK, Pakistan</p>
            </div>

            {/* Social Icons */}
            <div className="flex gap-5 mt-6">
              <a href="#" className="text-gray-400 hover:text-white text-xl">
                <FaLinkedin />
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-xl">
                <FaGithub />
              </a>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <form className="bg-slate-900 p-6 rounded-xl shadow-lg space-y-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded-md bg-slate-800 text-white border border-gray-600 focus:outline-none focus:border-gray-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 rounded-md bg-slate-800 text-white border border-gray-600 focus:outline-none focus:border-gray-400"
            />
            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full px-4 py-3 rounded-md bg-slate-800 text-white border border-gray-600 focus:outline-none focus:border-gray-400"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-950 border border-transparent hover:border-gray-400 text-white px-6 py-3 rounded-md font-medium transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
