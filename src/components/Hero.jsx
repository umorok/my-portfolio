import { motion } from "framer-motion";
import image from "../assets/main pic.jpeg";

function Hero() {
  return (
    <section className="min-h-screen px-6">
      <div className="mx-auto flex max-w-7xl flex-col-reverse items-center justify-center gap-16 pt-24 md:flex-row">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-center md:text-left"
        >
          <p className="mb-4 text-blue-400">Frontend Engineer</p>

          <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            Building Modern
            <span className="block text-blue-400">Digital Experiences</span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-gray-400">
            I create responsive web solutions that combine clean design,
            seamless functionality, and structured backend systems using React,
            Tailwind, and Django.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4 md:justify-start">
            <a
              href="#projects"
              className="rounded-xl bg-white px-6 py-3 font-medium text-black transition hover:scale-105"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="rounded-xl border border-white/10 px-6 py-3 transition hover:border-white"
            >
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <img
            src={image}
            alt="Developer"
            className="h-72 w-72 rounded-3xl object-cover md:h-[30rem] md:w-[25rem]"
          />

          <div className="absolute inset-0 rounded-3xl border border-white/10" />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
