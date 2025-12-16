import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Características", href: "#features" },
    { label: "Demo", href: "#beta-access" },
    { label: "Seguridad", href: "#security" },
    { label: "Contacto", href: "#contact" },
    { label: "Precios", href: "#pricing" }
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 w-full z-50 bg-white/80 dark:bg-black/50 backdrop-blur-md border-b border-white/20"
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold flex items-center gap-2 cursor-pointer group">
            <motion.span 
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-r from-orange-400 to-orange-500 rounded-lg w-8 h-8 flex items-center justify-center text-white font-bold text-sm"
            >
              D
            </motion.span>
            <span className="font-sans text-gray-900 dark:text-white group-hover:text-orange-500 transition-colors">Dinely</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link, idx) => (
            <motion.a 
              key={link.href}
              href={link.href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-sm font-medium text-gray-600 hover:text-orange-600 dark:text-gray-300 dark:hover:text-orange-400 transition-colors cursor-pointer px-4 py-2 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-900/20"
            >
              {link.label}
            </motion.a>
          ))}
          <motion.a 
            href="#beta-access" 
            className="ml-4"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button className="bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white rounded-full px-6 cursor-pointer shadow-lg hover:shadow-xl transition-shadow">
              Acceso Beta
            </Button>
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 text-gray-600 dark:text-gray-300 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a 
                  key={link.href}
                  href={link.href} 
                  className="text-base font-medium text-gray-900 dark:text-white cursor-pointer hover:text-orange-600 dark:hover:text-orange-400 py-2 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <hr className="border-gray-100 dark:border-gray-800 my-2" />
              <a href="#beta-access" onClick={() => setIsOpen(false)}>
                <Button className="w-full justify-center bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full cursor-pointer">
                  Solicitar Acceso Beta
                </Button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}