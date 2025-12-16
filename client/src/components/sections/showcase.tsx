import { Check, BarChart3, TrendingUp, PieChart } from "lucide-react";
import { motion } from "framer-motion";
import movimientosImg from "@assets/image_1765861410224.png";

export function Showcase() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-black overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Reports Section */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-32">
          <div className="flex-1 order-2 lg:order-1">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Reportes que Cuentan la Historia de tu Dinero
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              Dinely genera reportes detallados con análisis profundos impulsados por IA. Comprende tus patrones de gasto, identifica tendencias y recibe recomendaciones personalizadas para optimizar tus finanzas.
            </p>
            
            <ul className="space-y-4">
              {[
                "Gráficos interactivos y visualización de datos en tiempo real",
                "Análisis de tendencias mensuales, anuales y personalizadas",
                "Insights automáticos generados por IA sobre tus hábitos financieros",
                "Exportación de reportes en múltiples formatos",
                "Comparativas inteligentes y benchmarking de gastos"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-1 order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-200 to-orange-100 dark:from-orange-900/20 dark:to-orange-900/20 rounded-3xl blur-3xl opacity-40"></div>
              <div className="relative bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 shadow-2xl">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-900/50 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <BarChart3 className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                      <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">Gastos</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">S/ 4,250</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">↓ 12% vs mes anterior</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-900/50 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
                      <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">Ahorros</span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">S/ 2,800</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">↑ 8% vs mes anterior</p>
                  </div>
                </div>
                <div className="h-40 bg-gradient-to-t from-orange-100/50 to-orange-50/50 dark:from-orange-900/30 dark:to-orange-900/30 rounded-2xl flex items-end justify-center p-4 gap-1">
                  {[35, 55, 45, 65, 50, 70, 80].map((height, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-orange-400 to-orange-300 rounded-t-lg opacity-80"
                      style={{ height: `${height}%` }}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${height}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.6 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* AI Intelligence Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-orange-400 via-orange-500 to-orange-400 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          </div>
          <div className="relative z-10">
            <div className="max-w-3xl">
              <h3 className="text-3xl md:text-4xl font-bold mb-6">
                Inteligencia Artificial que Aprende de Ti
              </h3>
              <p className="text-lg opacity-90 mb-8 leading-relaxed">
                Nuestro modelo de IA y LLM analiza millones de transacciones para aprender tus patrones únicos. Con el tiempo, Dinely se vuelve cada vez más inteligente, ofreciéndote recomendaciones cada vez más precisas y personalizadas para maximizar tus ahorros y optimizar tu salud financiera.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Análisis Predictivo",
                    desc: "Anticipa gastos futuros basado en tu historial"
                  },
                  {
                    title: "Categorización Automática",
                    desc: "Clasifica transacciones sin que hagas nada"
                  },
                  {
                    title: "Recomendaciones Inteligentes",
                    desc: "Sugerencias personalizadas para ahorrar más"
                  },
                  {
                    title: "Detección de Anomalías",
                    desc: "Identifica gastos inusuales automáticamente"
                  }
                ].map((item, i) => (
                  <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <p className="font-semibold mb-2">{item.title}</p>
                    <p className="text-sm opacity-90">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
