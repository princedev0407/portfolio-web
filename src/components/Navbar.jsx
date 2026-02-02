import React, { useState } from "react";
import { FaGithub, FaLinkedin, FaBars, FaTimes } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import {SOCIALS} from '../config/socials.js'
import {SITE} from '../config/site.js'


const Navbar = () => {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-900/70 backdrop-blur-md border-b border-slate-800">
      <div className="h-16 flex items-center justify-between px-6 md:px-12">
        {/* Logo */}
        <div className="group relative">
          <div
            className="absolute -inset-1 bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 
            rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-500"
          ></div>
          <div
            onClick={() => scrollToSection("home")}
            className="relative text-2xl font-bold bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 
            bg-clip-text text-transparent cursor-pointer transition-all duration-300 hover:scale-105"
          >
            Prince.dev
          </div>
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex space-x-10 text-slate-300 font-medium">
          <li
            onClick={() => scrollToSection("home")}
            className="nav-link cursor-pointer"
          >
            Home
          </li>
          <li
            onClick={() => scrollToSection("skills")}
            className="nav-link cursor-pointer"
          >
            Skills
          </li>
          <li
            onClick={() => scrollToSection("projects")}
            className="nav-link cursor-pointer"
          >
            Projects
          </li>
          <li
            onClick={() => scrollToSection("contact")}
            className="nav-link cursor-pointer"
          >
            Connect
          </li>
        </ul>

        {/* Desktop Right */}
        <div className="hidden md:flex items-center space-x-5">
          <SocialIcons />
          <ResumeButton />
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-slate-300 text-2xl focus:outline-none"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}

      <div
        className={`md:hidden overflow-hidden transition-all duration-500
        ${open ? "max-h-125 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="px-6 pb-6 space-y-6 bg-slate-900/95 border-t border-slate-800">
          {/* Links */}
          <ul className="space-y-4 text-slate-300 font-medium">
            <li
              onClick={() => {
                scrollToSection("home");
                setOpen(false);
              }}
              className="nav-link"
            >
              Home
            </li>
            <li
              onClick={() => {
                scrollToSection("skills");
                setOpen(false);
              }}
              className="nav-link"
            >
              Skills
            </li>
            <li
              onClick={() => {
                scrollToSection("projects");
                setOpen(false);
              }}
              className="nav-link"
            >
              Projects
            </li>
            <li
              onClick={() => {
                scrollToSection("contact");
                setOpen(false);
              }}
              className="nav-link"
            >
              Connect
            </li>
          </ul>

          {/* Social Icons */}
          <div className="flex items-center gap-6 pt-4">
            <SocialIcons />
          </div>

          {/* Resume */}
          <ResumeButton full />
        </div>
      </div>
    </nav>
  );
};

/* ---------------- Social Icons ---------------- */

const SocialIcons = () => (
  <>
    <a
      href={SOCIALS.github}
      target="_blank"
      rel="noopener noreferrer"
      className="text-slate-400 hover:text-white hover:scale-110 transition-all"
    >
      <FaGithub size={26} />
    </a>

    <a
      href={SOCIALS.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className="text-slate-400 hover:text-blue-500 hover:scale-110 transition-all"
    >
      <FaLinkedin size={26} />
    </a>

    <a
      href={SOCIALS.leetcode}
      target="_blank"
      rel="noopener noreferrer"
      className="text-slate-400 hover:text-orange-500 hover:scale-110 transition-all"
    >
      <SiLeetcode size={26} />
    </a>
  </>
);

const ResumeButton = ({ full }) => (
  <div className="relative group overflow-hidden rounded-lg">
    <button className="relative px-8 py-4 bg-linear-to-br from-pink-600 to-purple-700 text-white font-bold rounded-lg shadow-lg transition-all duration-500 transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-3 z-10 overflow-hidden group">

      <div className="absolute inset-0 bg-linear-to-br from-pink-600 to-purple-700 transition-all duration-500"></div>


      <div className="absolute inset-0 bg-linear-to-r from-cyan-500 to-blue-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"></div>


      <div className="absolute inset-0 bg-linear-to-r from-emerald-500 to-teal-600 transform translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out delay-100"></div>

  
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.1),transparent_70%)]"></div>

      <div className="relative z-10 flex items-center gap-3">
        <svg
          className="w-5 h-5 group-hover:rotate-12 transition-transform duration-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <span className="relative">
          <a href={SITE.resume} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
          <span className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-0.5 bg-white transition-all duration-500"></span>
        </span>
      </div>
    </button>
  </div>
);

export default Navbar;
