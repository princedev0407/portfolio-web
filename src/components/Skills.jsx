import React from "react";
import { FaReact, FaJava, FaHtml5, FaJs, FaDatabase } from "react-icons/fa";
import { SiSpringboot, SiHibernate, SiCss3 } from "react-icons/si";

const skills = [
  { name: "React", icon: <FaReact />, color: "text-cyan-400" },
  { name: "Java", icon: <FaJava />, color: "text-red-500" },
  { name: "JavaScript", icon: <FaJs />, color: "text-yellow-400" },
  { name: "HTML", icon: <FaHtml5 />, color: "text-orange-500" },
  { name: "CSS", icon: <SiCss3 />, color: "text-blue-500" },
  { name: "Spring Boot", icon: <SiSpringboot />, color: "text-orange-400" },
  { name: "Hibernate", icon: <SiHibernate />, color: "text-green-500" },
  { name: "SQL", icon: <FaDatabase />, color: "text-purple-400" },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            Skills & <span className="text-blue-500">Tools</span>
          </h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            Technologies I use to build fast, scalable and modern applications
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="group relative flex flex-col items-center justify-center 
                p-6 rounded-2xl bg-slate-900/70 backdrop-blur
                border border-slate-800
                transition-all duration-500
                hover:-translate-y-3 hover:shadow-xl hover:shadow-blue-500/10"
            >
              {/* Glow border */}
              <div
                className="absolute inset-0 rounded-2xl bg-linear-to-r 
                from-blue-500 via-purple-500 to-pink-500
                opacity-0 group-hover:opacity-15 blur transition-opacity duration-500"
              />

              {/* Icon badge */}
              <div
                className="relative z-10 mb-4 flex items-center justify-center
                w-14 h-14 rounded-xl
                bg-slate-800 border border-slate-700
                group-hover:scale-110 transition-transform duration-500"
              >
                <span className={`text-3xl ${skill.color}`}>{skill.icon}</span>
              </div>

              {/* Skill name */}
              <p className="relative z-10 text-slate-200 font-medium tracking-wide">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
