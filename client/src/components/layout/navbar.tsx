import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-black/50 backdrop-blur-md border-b border-white/20">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold flex items-center gap-2 cursor-pointer">
            <span className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg w-8 h-8 flex items-center justify-center text-white">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
            </span>
            <span className="font-sans text-gray-900 dark:text-white">Luminous</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-gray-600 hover:text-primary dark:text-gray-300 transition-colors cursor-pointer">Características</a>
          <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-primary dark:text-gray-300 transition-colors cursor-pointer">Cómo funciona</a>
          <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-primary dark:text-gray-300 transition-colors cursor-pointer">Precios</a>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-gray-600 dark:text-gray-300 cursor-pointer">Iniciar Sesión</Button>
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-6 cursor-pointer">Registrarse</Button>
          </div>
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
            <div className="px-6 py-8 flex flex-col gap-4">
              <a href="#features" className="text-lg font-medium text-gray-900 dark:text-white cursor-pointer" onClick={() => setIsOpen(false)}>Características</a>
              <a href="#how-it-works" className="text-lg font-medium text-gray-900 dark:text-white cursor-pointer" onClick={() => setIsOpen(false)}>Cómo funciona</a>
              <a href="#pricing" className="text-lg font-medium text-gray-900 dark:text-white cursor-pointer" onClick={() => setIsOpen(false)}>Precios</a>
              <hr className="border-gray-100 dark:border-gray-800 my-2" />
              <Button variant="outline" className="w-full justify-center">Iniciar Sesión</Button>
              <Button className="w-full justify-center bg-primary text-white">Registrarse</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}