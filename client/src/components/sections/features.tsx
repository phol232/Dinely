import { 
  BarChart3, 
  Wallet, 
  Sparkles, 
  BrainCircuit, 
  TrendingUp, 
  FileText,
  Zap
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: <Wallet className="w-6 h-6" />,
    title: "Movimientos Inteligentes",
    description: "Gestiona tus ingresos y gastos con facilidad. Categoriza cada transacción automáticamente con IA.",
    color: "bg-blue-100 text-blue-600"
  },
  {
    icon: <BrainCircuit className="w-6 h-6" />,
    title: "Asistente IA",
    description: "Obtén recomendaciones personalizadas impulsadas por inteligencia artificial y LLM. Análisis predictivo de tus patrones de gasto.",
    color: "bg-orange-100 text-orange-600"
  },
  {
    icon: <FileText className="w-6 h-6" />,
    title: "Reportes Avanzados",
    description: "Visualiza tu salud financiera con gráficos detallados, reportes mensuales y análisis de tendencias.",
    color: "bg-orange-100 text-orange-600"
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Insights en Tiempo Real",
    description: "Recibe alertas inteligentes sobre oportunidades de ahorro y áreas donde puedes optimizar tus gastos.",
    color: "bg-emerald-100 text-emerald-600"
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Predicciones Futuras",
    description: "Modelos predictivos que anticipan tus necesidades financieras y sugieren estrategias de ahorro.",
    color: "bg-pink-100 text-pink-600"
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Automatización Inteligente",
    description: "Configura reglas automáticas que se adaptan a tu comportamiento. Presupuestos y metas que aprenden de ti.",
    color: "bg-yellow-100 text-yellow-600"
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-white dark:bg-black relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/3 -left-1/4 w-[800px] h-[800px] bg-orange-400/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-orange-300/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Potencia Impulsada por IA y Aprendizaje Automático
            </h2>
            <p className="text-lg text-gray-500 dark:text-gray-400">
              Dinely utiliza inteligencia artificial y LLM para ofrecerte insights únicos y personalizados sobre tus finanzas.
            </p>
          </motion.div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              data-testid={`feature-card-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
              className="p-8 rounded-3xl border border-gray-100 dark:border-gray-800 hover:border-orange-100 dark:hover:border-orange-900/30 hover:shadow-xl hover:shadow-orange-400/10 transition-all bg-gradient-to-br from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-900/30 group cursor-pointer"
            >
              <motion.div 
                className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${feature.color}`}
                whileHover={{ rotate: 360, scale: 1.2 }}
                transition={{ duration: 0.5 }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}