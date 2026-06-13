import { motion } from "framer-motion";

function BackgroundGlow() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Blue glow */}
      <motion.div
        animate={{
          x: [0, 120, 0],
          y: [0, -80, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[-8rem] top-20 h-[400px] w-[400px] rounded-full bg-blue-500/20 blur-[120px]"
      />

      {/* Purple glow */}
      <motion.div
        animate={{
          x: [0, -120, 0],
          y: [0, 80, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[-8rem] top-[40%] h-[500px] w-[500px] rounded-full bg-purple-500/20 blur-[140px]"
      />

      {/* Extra soft center glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-60" />
    </div>
  );
}

export default BackgroundGlow;
