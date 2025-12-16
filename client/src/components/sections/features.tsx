import { 
  BarChart3, 
  Wallet, 
  Target, 
  BrainCircuit, 
  Settings, 
  FileText
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: <Wallet className="w-6 h-6" />,
    title: "Movimientos",
    description: "Gestiona tus ingresos y gastos con facilidad. Categoriza cada transacción automáticamente.",
    color: "bg-blue-100 text-blue-600"
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Planificación",
    description: "Establece presupuestos, metas de ahorro y gestiona tus deudas de manera inteligente.",
    color: "bg-green-100 text-green-600"
  },
  {
    icon: <BrainCircuit className="w-6 h-6" />,
    title: "Inteligencia",
    description: "Insights impulsados por IA para optimizar tus gastos y maximizar tus ahorros.",
    color: "bg-purple-100 text-purple-600"
  },
  {
    icon: <FileText className="w-6 h-6" />,
    title: "Reportes",
    description: "Visualiza tu salud financiera con gráficos detallados y reportes mensuales.",
    color: "bg-orange-100 text-orange-600"
  },
  {
    icon: <Settings className="w-6 h-6" />,
    title: "Configuración",
    description: "Personaliza tu experiencia, cuentas y preferencias de seguridad.",
    color: "bg-gray-100 text-gray-600"
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-white dark:bg-black relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Empoderando a las personas para tomar el control
          </h2>
          <p className="text-lg text-gray-500 dark:text-gray-400">
            Una suite completa de herramientas diseñadas para simplificar tu vida financiera.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-3xl border border-gray-100 dark:border-gray-800 hover:border-indigo-100 dark:hover:border-indigo-900/30 hover:shadow-lg transition-all bg-gray-50 dark:bg-gray-900/50 group"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${feature.color} group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
          
          {/* Call to Action Card */}
          <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-700 text-white flex flex-col justify-center items-start shadow-xl">
            <h3 className="text-2xl font-bold mb-4">¿Listo para empezar?</h3>
            <p className="mb-6 opacity-90">Únete a miles de usuarios que ya mejoraron sus finanzas.</p>
            <button className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors">
              Crear cuenta gratis
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}