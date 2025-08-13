import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const roles = [
  "Senior Software Developer",
  "ASP.NET Core Developer",
  "Full Stack Developer"
];

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);

  // Cycle through roles every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Left Black */}
      <div className="absolute left-0 top-0 w-1/2 h-full bg-black"></div>

      {/* Right Gradient */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-b from-gray-300 to-gray-500"></div>

      {/* Text */}
      <div className="relative z-10 w-full max-w-6xl px-6 flex flex-col justify-center h-full text-center sm:text-left">
       
        {/* Name */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-4">
          Hi, I'm <span className="text-yellow-400">Durga Devi Ambalakaran</span>
        </h1>

        {/* Animated Roles */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 h-12 relative">
          <AnimatePresence mode="wait">
            <motion.span
              key={currentRole}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="absolute left-0 top-0 w-full"
            >
              {roles[currentRole]}
            </motion.span>
          </AnimatePresence>
        </h2>

        {/* Experience & Company */}
        <motion.p
          className="text-white text-base sm:text-lg md:text-xl mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Senior Software Developer at <span className="font-semibold">Prosares Solution Pvt Ltd</span> | May '19 — Present | Mumbai, India
        </motion.p>

        {/* Description */}
        <motion.p
          className="text-white text-sm sm:text-base md:text-lg max-w-full sm:max-w-xl leading-relaxed tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          I build scalable, efficient, and user-friendly applications using ASP.NET Core, C#, SQL, MySQL, Web API, and modern front-end technologies like React. Passionate about clean code, innovative solutions, and delivering high-quality software.
        </motion.p>
      </div>
    </section>
  );
};

export default Hero;
