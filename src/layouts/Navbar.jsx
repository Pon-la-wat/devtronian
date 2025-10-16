import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TerminalSquare, Menu, X } from "lucide-react";

const navLinks = [
  { name: "stack.ts", href: "#stack" },
  { name: "projects.ts", href: "#projects" },
  { name: "about.md", href: "#about" },
  { name: "contact.json", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const menuVariants = {
    hidden: {
      opacity: 0,
      y: -20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        staggerChildren: 0.1,
      },
    },
    exit: {
        opacity: 0,
        y: -20,
    }
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/70 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5 text-xs">
        <div className="flex items-center justify-between h-11">
          {/* Logo */}
          <div className="flex">
            <a href="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors">
              <TerminalSquare size={16} />
              <span className="font-mono">Devtronian:~/portfolio</span>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-mono text-sm text-gray-300 hover:bg-gray-700/50 hover:text-white px-3 py-2 rounded-md transition-colors text-xs"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={toggleMenu}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800/50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white transition-colors"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={menuVariants}
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)} // Close menu on link click
                  className="font-mono text-gray-300 hover:bg-gray-700/50 hover:text-white block px-3 py-2 rounded-md transition-colors text-xs"
                  variants={linkVariants}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;