import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-8 px-6 ">
      <div className="max-w-6xl h-[80px] mx-auto flex flex-col items-center md:flex-row md:justify-between gap-6">
        <p className="text-center md:text-left text-gray-300 text-sm md:text-base">
          © 2025 IdeaShare. A place to share creative ideas.
        </p>

        <nav className="flex flex-wrap justify-center gap-6 text-base">
          <Link to="/about" className="hover:text-gray-400 transition">
            About
          </Link>
          <Link to="/contact" className="hover:text-gray-400 transition">
            Contact
          </Link>
          <Link to="/privacy" className="hover:text-gray-400 transition">
            Privacy
          </Link>
        </nav>

        <div className="flex gap-6">
          <a href="#" className="hover:text-gray-400 transition">
            <FaInstagram size={28} />
          </a>
          <a href="#" className="hover:text-gray-400 transition">
            <FaLinkedin size={28} />
          </a>
          <a href="#" className="hover:text-gray-400 transition">
            <FaGithub size={28} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
