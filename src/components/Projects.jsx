import React, { useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const majorProjects = [
  {
    title: "Academy Management System",
    description:
      "Full-stack system built using Hibernate, JSP, Servlets and PostgreSQL following MVC architecture.",
    tech: ["Hibernate", "JSP", "Servlet", "PostgreSQL", "MVC"],
    github: "https://github.com/princedev0407/Student-Management-System",
  },
  {
    title: "E-Commerce Web App",
    description:
      "E-commerce platform with authentication, cart, order management and backend integration.",
    tech: ["React", "Spring Boot", "PostgreSQL"],
    github: "https://github.com/princedev0407/E-Commerce_Shoply",
  },
  {
    title: "Portfolio Website",
    description:
      "Personal portfolio website built using React, Vite and Tailwind CSS.",
    tech: ["React", "Vite", "Tailwind"],
    github: "https://github.com/princedev0407/portfolio-web",
  },
];

const cloneProjects = [
  {
    title: "Tesla Website Clone",
    description:
      "Pixel-perfect Tesla landing page clone using pure HTML and CSS.",
    tech: ["HTML", "CSS"],
    github: "https://github.com/princedev0407/Tesla-Clone",
  },
  {
    title: "Kamya Food Website Clone",
    description: "Food website UI clone created using only HTML and CSS.",
    tech: ["HTML", "CSS"],
    github: "https://github.com/princedev0407/KamyaFoodcloned",
  },
  {
    title: "Microsoft Website Clone",
    description:
      "Microsoft homepage clone focusing on layout and responsiveness.",
    tech: ["HTML", "CSS"],
    github: "https://github.com/princedev0407/Microsoft-Clone",
  },
  {
    title: "Redux Website Clone",
    description:
      "Redux official website clone built to practice layouts and styling.",
    tech: ["HTML", "CSS"],
    github: "https://github.com/princedev0407/ReduxCloned",
  },
];

const Projects = () => {
  const [activeTab, setActiveTab] = useState("major");
  const data = activeTab === "major" ? majorProjects : cloneProjects;
  return (
    <section id="projects" className="py-24 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold">
            My <span className="text-blue-500">Projects</span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            Real-world applications and learning-based website clones
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-14">
          <div
            className="relative flex bg-slate-900/40 backdrop-blur-md 
    border border-slate-700/50 rounded-2xl p-1 shadow-xl"
          >
            {/* Animated gradient border */}
            <div
              className="absolute -inset-1 bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 
      rounded-2xl opacity-30 blur transition-all duration-500"
            ></div>

            {/* Background glow */}
            <div
              className={`absolute top-1 bottom-1 rounded-xl bg-linear-to-r from-blue-500/20 to-purple-600/20 
      transition-all duration-500 ease-out ${
        activeTab === "major"
          ? "left-1 w-[calc(50%-0.5rem)]"
          : "left-[calc(50%+0.5rem)] w-[calc(50%-0.5rem)]"
      }`}
            ></div>

            <button
              onClick={() => setActiveTab("major")}
              className={`relative z-10 px-8 py-3 rounded-xl text-sm font-semibold transition-all duration-300 w-48
        ${
          activeTab === "major"
            ? "text-white"
            : "text-slate-300 hover:text-white"
        }`}
            >
              <span className="relative flex items-center justify-center gap-2">
                {activeTab === "major" && (
                  <div className="absolute -left-2 w-1 h-4 bg-linear-to-b from-blue-400 to-purple-400 rounded-full"></div>
                )}
                Major Projects
                {activeTab === "major" && (
                  <svg
                    className="w-4 h-4 animate-pulse"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                )}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("clone")}
              className={`relative z-10 px-8 py-3 rounded-xl text-sm font-semibold transition-all duration-300 w-48
        ${
          activeTab === "clone"
            ? "text-white"
            : "text-slate-300 hover:text-white"
        }`}
            >
              <span className="relative flex items-center justify-center gap-2">
                {activeTab === "clone" && (
                  <div className="absolute -left-2 w-1 h-4 bg-linear-to-b from-blue-400 to-purple-400 rounded-full"></div>
                )}
                Website Clones
                {activeTab === "clone" && (
                  <svg
                    className="w-4 h-4 animate-pulse"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                )}
              </span>
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {data.map((project, index) => (
            <div
              key={index}
              className="group relative bg-slate-900/70 backdrop-blur
              border border-slate-800 rounded-2xl p-6
              transition-all duration-500
              hover:-translate-y-3 hover:shadow-xl hover:shadow-blue-500/10"
            >
              {/* Gradient bar */}
              <div
                className="absolute inset-x-0 top-0 h-0.75
                bg-linear-to-r from-blue-500 to-purple-600
                opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl"
              />

              <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-400 transition-colors">
                {project.title}
              </h3>

              <p className="text-slate-400 text-sm leading-relaxed mb-5">
                {project.description}
              </p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 rounded-full
                    bg-slate-800/80 text-slate-300
                    border border-slate-700
                    group-hover:border-blue-500/40 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* GitHub link */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium
                text-blue-400 hover:text-blue-500 transition-colors"
              >
                <FaGithub className="text-lg" />
                View on GitHub →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
