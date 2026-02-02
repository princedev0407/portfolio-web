import React from 'react'
import { FaEnvelope, FaGithub, FaLinkedin, FaHeart } from 'react-icons/fa'
import {SOCIALS} from '../config/socials.js'

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-20 bg-slate-950 text-white border-t border-slate-800"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">

        {/* Heading */}
        <div className="mb-2">
          <h2 className="text-4xl font-bold">
            Let's <span className="bg-linear-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Connect
            </span>
          </h2>
          <div className="w-20 h-1 mx-auto mt-3 bg-linear-to-r from-blue-500 to-purple-500 rounded-full"></div>
        </div>

        <p className="mt-4 text-slate-300 max-w-xl mx-auto">
          I'm open to internships, full-time roles, and freelance opportunities.
          Feel free to reach out if you'd like to collaborate or discuss an opportunity.
        </p>

        {/* Contact Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">

          {/* Email */}
          <a
            href={`mailto:${SOCIALS.email}`}
            className="group p-5 bg-slate-900/50 border border-slate-800 rounded-xl
              hover:border-blue-500/30 hover:bg-slate-900 transition-all duration-300
              flex flex-col items-center gap-2 hover:-translate-y-1"
          >
            <div className="p-3 rounded-full bg-blue-500/10 group-hover:bg-blue-500/20 transition-colors">
              <FaEnvelope className="text-blue-400 text-xl" />
            </div>
            <span className="font-medium text-slate-200">Email</span>
          </a>

          {/* GitHub */}
          <a
            href={SOCIALS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 bg-slate-900/50 border border-slate-800 rounded-xl
              hover:border-slate-500/30 hover:bg-slate-900 transition-all duration-300
              flex flex-col items-center gap-2 hover:-translate-y-1"
          >
            <div className="p-3 rounded-full bg-slate-800 group-hover:bg-slate-700 transition-colors">
              <FaGithub className="text-slate-300 text-xl" />
            </div>
            <span className="font-medium text-slate-200">GitHub</span>
          </a>

          {/* LinkedIn */}
          <a
            href={SOCIALS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 bg-slate-900/50 border border-slate-800 rounded-xl
              hover:border-blue-600/30 hover:bg-slate-900 transition-all duration-300
              flex flex-col items-center gap-2 hover:-translate-y-1"
          >
            <div className="p-3 rounded-full bg-blue-600/10 group-hover:bg-blue-600/20 transition-colors">
              <FaLinkedin className="text-blue-400 text-xl" />
            </div>
            <span className="font-medium text-slate-200">LinkedIn</span>
          </a>

        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-slate-800">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Built & Design By Prince. 
          </p>
        </div>

      </div>
    </section>
  )
}

export default Contact