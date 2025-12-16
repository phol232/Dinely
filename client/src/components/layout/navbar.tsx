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
            <span className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg w-8 h-8 flex items-center justify-center text-white font-bold text-sm">
              D
            </span>
            <span className="font-sans text-gray-900 dark:text-white">Dinely</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 transition-colors cursor-pointer">Características</a>
          <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 transition-colors cursor-pointer">Planes</a>
          <a href="https://play.google.com/store/apps/details?id=com.tesis.finan" target="_blank" rel="noopener noreferrer">
            <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-full px-6 cursor-pointer">Descargar App</Button>
          </a>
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
              <a href="#pricing" className="text-lg font-medium text-gray-900 dark:text-white cursor-pointer" onClick={() => setIsOpen(false)}>Planes</a>
              <hr className="border-gray-100 dark:border-gray-800 my-2" />
              <a href="https://play.google.com/store/apps/details?id=com.tesis.finan" target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}>
                <Button className="w-full justify-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full cursor-pointer">Descargar en Play Store</Button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}