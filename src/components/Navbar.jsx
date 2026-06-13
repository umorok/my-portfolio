import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [hidden, setHidden] = useState(false);

  const lastScrollY = useRef(0);

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  // Scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;

      if (current > lastScrollY.current && current > 80) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      lastScrollY.current = current;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Active section tracker
  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.6 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 z-[60]"
      />

      <motion.nav
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.4 }}
        className="fixed top-0 z-50 w-full"
      >
        {/* Glass background */}
        <div className="border-b border-white/10 bg-black/40 backdrop-blur-2xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
            {/* Logo */}
            <h1 className="text-xl font-bold tracking-widest text-white">
              UBONG
            </h1>

            {/* Desktop Links */}
            <ul className="hidden md:flex gap-10 text-sm relative">
              {links.map((link) => (
                <li key={link.name} className="relative">
                  <a
                    href={link.href}
                    className={`transition duration-300 ${
                      active === link.href.replace("#", "")
                        ? "text-white"
                        : "text-gray-400"
                    } hover:text-white`}
                  >
                    {link.name}
                  </a>

                  {/* active dot indicator */}
                  {active === link.href.replace("#", "") && (
                    <motion.div
                      layoutId="activeDot"
                      className="absolute -bottom-3 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-blue-500"
                    />
                  )}
                </li>
              ))}
            </ul>

            {/* Mobile button */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden text-white text-2xl"
            >
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden bg-black/90 backdrop-blur-xl border-b border-white/10 px-6 py-8"
            >
              <ul className="flex flex-col gap-6 text-lg">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`transition ${
                        active === link.href.replace("#", "")
                          ? "text-white"
                          : "text-gray-400"
                      }`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}

export default Navbar;
