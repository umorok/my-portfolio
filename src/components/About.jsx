import { motion } from "framer-motion";
import {
  FaReact,
  FaJs,
  FaCss3Alt,
  FaPython,
  FaGitAlt,
  FaMobileAlt,
} from "react-icons/fa";

import { SiTailwindcss, SiDjango, SiFramer } from "react-icons/si";

function About() {
  const skills = [
    { name: "React", icon: FaReact, color: "text-blue-400" },
    { name: "JavaScript", icon: FaJs, color: "text-yellow-400" },
    { name: "Tailwind", icon: SiTailwindcss, color: "text-cyan-400" },
    { name: "Django", icon: SiDjango, color: "text-green-400" },
    { name: "Framer Motion", icon: SiFramer, color: "text-purple-400" },
    { name: "Git", icon: FaGitAlt, color: "text-orange-500" },
    { name: "SQLite", icon: FaPython, color: "text-indigo-400" },
    { name: "Responsive Design", icon: FaMobileAlt, color: "text-pink-400" },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mx-auto max-w-7xl px-6 py-32"
    >
      <div className="grid gap-12 md:grid-cols-2 items-center">
        {/* LEFT TEXT */}
        <div>
          <h2 className="text-4xl font-bold md:text-5xl">About Me</h2>

          <p className="mt-6 text-lg leading-relaxed text-gray-400">
            I am Ubong Umorok, a frontend developer/engineer focused on
            delivering high-quality, responsive, and performance-driven user
            experiences. I specialize in translating ideas into polished
            interfaces and continuously improving development efficiency and
            standards.
          </p>
        </div>

        {/* RIGHT SKILLS GRID */}
        <div className="grid grid-cols-2 gap-4">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition"
              >
                {/* ICON */}
                <Icon className={`text-xl ${skill.color}`} />

                {/* TEXT */}
                <span className="text-gray-300 group-hover:text-white transition">
                  {skill.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}

export default About;
