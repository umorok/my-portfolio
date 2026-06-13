import { motion } from "framer-motion";

import {
  FaCode,
  FaLaptopCode,
  FaPaintBrush,
  FaGithub,
  FaCloud,
  FaMagic,
} from "react-icons/fa";

function Services() {
  const services = [
    {
      title: "Web Development",
      desc: "Building scalable, fast and responsive full-stack web applications.",
      icon: FaCode,
    },
    {
      title: "Frontend Engineering",
      desc: "Crafting modern UI interfaces with React and Tailwind.",
      icon: FaLaptopCode,
    },
    {
      title: "UI/UX Design",
      desc: "Designing clean, user-focused interfaces with strong visuals.",
      icon: FaPaintBrush,
    },
    {
      title: "Git & GitHub",
      desc: "Managing version control and collaboration workflows.",
      icon: FaGithub,
    },
    {
      title: "Hosting & Deployment",
      desc: "Deploying apps using Vercel, Netlify, and cloud platforms.",
      icon: FaCloud,
    },
    {
      title: "UI Effects & Motion",
      desc: "Adding smooth animations and modern UI interactions.",
      icon: FaMagic,
    },
  ];

  return (
    <section id="services" className="px-6 py-28">
      {/* Header */}
      <div className="mx-auto max-w-7xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm tracking-[0.3em] text-blue-400 uppercase"
        >
          What I Offer
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-3 text-5xl font-bold"
        >
          Services
        </motion.h2>

        <p className="mx-auto mt-4 max-w-2xl text-gray-400">
          I design and build modern digital experiences with clean code and
          smooth UI.
        </p>
      </div>

      {/* Grid */}
      <div className="mx-auto mt-16 grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
            >
              {/* Icon */}
              <div className="mb-5 inline-flex rounded-xl border border-white/10 bg-black/40 p-3 text-blue-400">
                <Icon size={22} />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold group-hover:text-blue-400 transition">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm text-gray-400 leading-relaxed">
                {service.desc}
              </p>

              {/* Hover line */}
              <div className="mt-6 h-[1px] w-0 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 group-hover:w-full" />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default Services;
