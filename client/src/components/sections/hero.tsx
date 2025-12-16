import { Button } from "@/components/ui/button";
import { PhoneMockup } from "@/components/ui/phone-mockup";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import movimientosImg from "@assets/image_1765861410224.png";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-gray-50 dark:bg-black">
      {/* Background Gradient Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block py-2 px-4 rounded-full bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 text-indigo-600 dark:text-indigo-300 text-sm font-semibold mb-6 border border-indigo-200 dark:border-indigo-800">
                🚀 Disponible en Play Store - Descarga Ahora
              </span>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 leading-[1.1]">
                Finanzas Más <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Inteligentes</span> Para Un Futuro Brillante
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Con Dinely, todas tus cuentas, inversiones y análisis están conectados y simplificados. Gestiona movimientos, planificación y reportes en un solo lugar.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <a href="https://play.google.com/store/apps/details?id=com.tesis.finan" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="rounded-full px-8 py-6 text-lg bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 cursor-pointer">
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3 13.5h8v8.5H3z M13 3h8v8h-8z M3 3h8v8.5H3z M13 13.5h8V22h-8z"/>
                    </svg>
                    Descargar en Play Store
                  </Button>
                </a>
                <Button variant="ghost" size="lg" className="rounded-full px-8 py-6 text-lg gap-2 group">
                  Ver Demo <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
              
              <div className="mt-12 flex items-center justify-center lg:justify-start gap-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-black bg-gray-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <p className="font-bold text-gray-900 dark:text-white">38,182+</p>
                  <p className="text-gray-500">Usuarios satisfechos</p>
                </div>
              </div>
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
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-20 -left-10 lg:-left-20 z-20 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl max-w-[200px] hidden sm:block"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Ingresos</p>
                  <p className="font-bold text-gray-900 dark:text-white">+S/ 13.5K</p>
                </div>
              </div>
              <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 w-[75%]"></div>
              </div>
            </motion.div>
            
             <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-40 -right-4 lg:right-0 z-20 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl hidden sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/></svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Balance Total</p>
                  <p className="font-bold text-gray-900 dark:text-white">PEN 3.04K</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}