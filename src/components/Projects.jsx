import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaShoppingBag,
  FaTshirt,
  FaFolderOpen,
  FaReact,
} from "react-icons/fa";

import { SiTailwindcss, SiDjango } from "react-icons/si";

function Projects() {
  const projects = [
    {
      title: "Avora",
      icon: FaCalendarAlt,
      description: "Reservation website built with React, Django and SQLite.",
      tech: [
        { name: "React", icon: FaReact },
        { name: "Tailwind", icon: SiTailwindcss },
        { name: "Django", icon: SiDjango },
      ],
      accent: "text-blue-400",
    },
    {
      title: "Hair Vendor",
      icon: FaShoppingBag,
      description:
        "Modern beauty and hair vendor platform with premium user experience.",
      tech: [
        { name: "React", icon: FaReact },
        { name: "Tailwind", icon: SiTailwindcss },
      ],
      accent: "text-pink-400",
    },
    {
      title: "Thrift Store",
      icon: FaTshirt,
      description:
        "Fashion-focused thrift store platform showcasing curated products.",
      tech: [
        { name: "React", icon: FaReact },
        { name: "Tailwind", icon: SiTailwindcss },
      ],
      accent: "text-green-400",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="flex items-center gap-3">
          <FaFolderOpen className="text-blue-400 text-3xl md:text-4xl" />

          <h2 className="text-4xl font-bold md:text-5xl">Featured Projects</h2>
        </div>

        <p className="mt-4 text-gray-400">
          A selection of projects showcasing frontend engineering skills.
        </p>
      </motion.div>

      {/* Grid */}
      <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => {
          const Icon = project.icon;

          return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm p-6"
            >
              {/* Project icon */}
              <div className="flex items-center justify-center h-20 w-20 rounded-2xl border border-white/10 bg-black/40 mb-6 group-hover:scale-110 transition">
                <Icon size={30} className={project.accent} />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-semibold group-hover:text-white transition">
                {project.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-gray-400">{project.description}</p>

              {/* Tech stack with icons */}
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => {
                  const TechIcon = tech.icon;

                  return (
                    <span
                      key={tech.name}
                      className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-sm text-gray-300"
                    >
                      <TechIcon className="text-base" />
                      {tech.name}
                    </span>
                  );
                })}
              </div>

              {/* Button */}
              <button className="mt-6 rounded-xl border border-white/10 px-5 py-2 transition hover:border-white hover:scale-[1.02]">
                View Project
              </button>

              {/* glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-r from-blue-500/10 via-transparent to-purple-500/10 pointer-events-none" />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default Projects;
