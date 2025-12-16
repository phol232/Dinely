import { Button } from "@/components/ui/button";
import { PhoneMockup } from "@/components/ui/phone-mockup";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import movimientosImg from "@assets/image_1765861410224.png";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-gray-50 dark:bg-black">
      {/* Background Gradient Orbs */}
      <motion.div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-orange-400/20 rounded-full blur-[120px] pointer-events-none"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div 
        className="absolute top-20 right-0 w-[600px] h-[600px] bg-orange-300/20 rounded-full blur-[100px] pointer-events-none"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.25, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <motion.span 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="inline-block py-2 px-4 rounded-full bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/30 dark:to-red-900/30 text-orange-600 dark:text-orange-300 text-sm font-semibold mb-6 border border-orange-200 dark:border-orange-800 cursor-default"
              >
                <motion.span
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
                  className="inline-block"
                >
                  ⚡
                </motion.span> Fase Beta - Acceso Exclusivo Limitado
              </motion.span>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-5xl lg:text-7xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 leading-[1.1]"
              >
                Finanzas Más <motion.span 
                  className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-500"
                  animate={{ 
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  style={{ backgroundSize: "200% 200%" }}
                >
                  Inteligentes
                </motion.span> Para Un Futuro Brillante
              </motion.h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Dinely está en fase beta exclusiva. Sé de los primeros en acceder a la inteligencia artificial que revolucionará cómo gestionas tus finanzas.
              </p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
              >
                <motion.a 
                  href="#beta-access"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="lg" className="rounded-full px-8 py-6 text-lg bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 cursor-pointer flex items-center gap-2">
                    <motion.svg 
                      className="w-5 h-5" 
                      fill="currentColor" 
                      viewBox="0 0 24 24"
                      animate={{ y: [0, -2, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <path d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z"/>
                    </motion.svg>
                    Solicitar Acceso Beta
                  </Button>
                </motion.a>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button variant="ghost" size="lg" className="rounded-full px-8 py-6 text-lg gap-2 group">
                    Ver Características <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.7 }}
                className="mt-12 flex items-center justify-center lg:justify-start gap-4"
              >
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <motion.div 
                      key={i} 
                      className="w-10 h-10 rounded-full border-2 border-white dark:border-black bg-gray-200 overflow-hidden"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.8 + i * 0.1, type: "spring" }}
                      whileHover={{ scale: 1.2, zIndex: 10 }}
                    >
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                    </motion.div>
                  ))}
                </div>
                <div className="text-sm">
                  <motion.p 
                    className="font-bold text-gray-900 dark:text-white"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                  >
                    38,182+
                  </motion.p>
                  <p className="text-gray-500">Usuarios satisfechos</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
          
          <div className="flex-1 relative w-full max-w-[500px] lg:max-w-none">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative z-10"
            >
              <PhoneMockup 
                src={movimientosImg}
                alt="App Dashboard"
                className="rotate-[-6deg] translate-y-10 lg:translate-x-10 hover:rotate-0 transition-transform duration-500"
              />
            </motion.div>
            
            {/* Floating Elements */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0, y: [0, -20, 0] }}
              transition={{ 
                opacity: { duration: 0.5, delay: 1 },
                x: { duration: 0.5, delay: 1 },
                y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }
              }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="absolute top-20 -left-10 lg:-left-20 z-20 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl max-w-[200px] hidden sm:block cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-2">
                <motion.div 
                  className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                </motion.div>
                <div>
                  <p className="text-xs text-gray-500">Ingresos</p>
                  <motion.p 
                    className="font-bold text-gray-900 dark:text-white"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    +S/ 13.5K
                  </motion.p>
                </div>
              </div>
              <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-green-500"
                  initial={{ width: "0%" }}
                  animate={{ width: "75%" }}
                  transition={{ duration: 1.5, delay: 1.5 }}
                />
              </div>
            </motion.div>
            
             <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0, y: [0, 20, 0] }}
              transition={{ 
                opacity: { duration: 0.5, delay: 1.2 },
                x: { duration: 0.5, delay: 1.2 },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }
              }}
              whileHover={{ scale: 1.1, rotate: -5 }}
              className="absolute bottom-40 -right-4 lg:right-0 z-20 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl hidden sm:block cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <motion.div 
                  className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600"
                  animate={{ rotate: [0, -360] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/></svg>
                </motion.div>
                <div>
                  <p className="text-xs text-gray-500">Balance Total</p>
                  <motion.p 
                    className="font-bold text-gray-900 dark:text-white"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  >
                    PEN 3.04K
                  </motion.p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}