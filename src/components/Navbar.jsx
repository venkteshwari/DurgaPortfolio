import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Home, User, FolderOpen, Github, Linkedin, Download } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: "Home", icon: <Home className="w-4 h-4 inline-block mr-2" /> },
    { name: "About", icon: <User className="w-4 h-4 inline-block mr-2" /> },
    { name: "Projects", icon: <FolderOpen className="w-4 h-4 inline-block mr-2" /> },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed w-full z-50 transition-all ${
        scrolled ? "bg-black/90 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6 text-white">
        {/* Logo */}
        <h1 className="text-2xl font-extrabold tracking-wide">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DBE2E9] to-[#B9BBB6]">
            DD
          </span>
        </h1>

        {/* Desktop & Tablet Menu */}
        <div className="hidden md:flex items-center gap-8 text-lg font-medium">
          <ul className="flex gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={`#${link.name.toLowerCase()}`}
                  className="relative group flex items-center"
                >
                  {link.icon} {link.name}
                  <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-gray-800 to-gray-900 transition-all group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>

          {/* Social Icons + Resume */}
          <div className="flex gap-4 ml-6 items-center">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-300 transition"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/durga-ashok-5001181b2/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-300 transition"
            >
              <Linkedin className="w-5 h-5" />
            </a>

            {/* Resume Button */}
            <a
              href="./resume_durga_ashok.pdf"
              download
              className="ml-4 px-4 py-2 flex items-center gap-2 bg-yellow-500 hover:bg-yellow-400 rounded text-black font-medium transition"
            >
              <Download className="w-4 h-4" /> Resume
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          {isOpen ? (
            <X className="w-7 h-7 cursor-pointer" onClick={() => setIsOpen(false)} />
          ) : (
            <Menu className="w-7 h-7 cursor-pointer" onClick={() => setIsOpen(true)} />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black/95 text-white px-6 py-4 space-y-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={`#${link.name.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="text-lg border-b border-gray-700 pb-2 hover:text-gray-300 transition flex items-center"
            >
              {link.icon} {link.name}
            </a>
          ))}

          {/* Mobile Social & Resume */}
          <div className="flex flex-col gap-4 pt-4">
            <div className="flex gap-6">
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-300 transition"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://linkedin.com/in/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-300 transition"
              >
                <Linkedin className="w-6 h-6" />
              </a>
            </div>

            <a
              href="./resume_durga_ashok.pdf"
              download
              className="px-4 py-2 flex justify-center items-center gap-2 bg-yellow-500 hover:bg-yellow-400 rounded text-black font-medium transition"
            >
              <Download className="w-5 h-5" /> Resume
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
