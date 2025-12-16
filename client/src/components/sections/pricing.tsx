import { Check } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Starter",
    price: "Gratis",
    description: "Perfecto para comenzar tu jornada financiera",
    features: [
      "Hasta 3 cuentas",
      "Categorización automática",
      "Reportes mensuales básicos",
      "Sincronización en 1 dispositivo",
      "Soporte por email"
    ],
    cta: "Descargar Ahora",
    popular: false
  },
  {
    name: "Pro",
    price: "S/ 29",
    period: "/mes",
    description: "Para usuarios que buscan control total de sus finanzas",
    features: [
      "Cuentas ilimitadas",
      "IA avanzada para insights",
      "Reportes detallados y exportables",
      "Sincronización en todos los dispositivos",
      "Análisis de gastos predictivo",
      "Alertas personalizadas",
      "Soporte prioritario",
      "Gráficos avanzados"
    ],
    cta: "Comenzar Prueba Gratis",
    popular: true
  },
  {
    name: "Premium",
    price: "S/ 59",
    period: "/mes",
    description: "Para profesionales y emprendedores",
    features: [
      "Todo en Pro, más:",
      "Gestión de inversiones",
      "Planificación de impuestos",
      "API para integraciones",
      "Asesoría financiera 1-a-1",
      "Exportación a contabilidad",
      "Multimoneda avanzada",
      "Backups automáticos"
    ],
    cta: "Comenzar Prueba Gratis",
    popular: false
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-white via-gray-50 to-white dark:from-black dark:via-gray-950 dark:to-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Planes Diseñados Para Ti
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Elige el plan perfecto y comienza a controlar tus finanzas hoy. Sin contratos, cancela cuando quieras.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6 max-w-7xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10, scale: plan.popular ? 1.05 : 1.02 }}
              data-testid={`pricing-card-${plan.name.toLowerCase()}`}
              className={`relative rounded-3xl border transition-all duration-300 cursor-pointer ${
                plan.popular
                  ? "border-orange-400 bg-gradient-to-br from-orange-50/50 to-orange-100/50 dark:from-orange-950/30 dark:to-orange-900/30 shadow-2xl md:scale-105 md:z-10"
                  : "border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/50 shadow-lg hover:shadow-xl hover:border-orange-200 dark:hover:border-orange-800"
              }`}
            >
              {plan.popular && (
                <motion.div 
                  initial={{ scale: 0, opacity: 0, y: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ 
                    scale: { delay: 0.3, type: "spring" },
                    y: { duration: 2, repeat: Infinity }
                  }}
                  className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-orange-400 to-orange-500 text-white text-sm font-bold rounded-full shadow-lg"
                >
                  MÁS POPULAR
                </motion.div>
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                  {plan.description}
                </p>

                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-gray-600 dark:text-gray-400">
                        {plan.period}
                      </span>
                    )}
                  </div>
                </div>

                <motion.a 
                  href="#beta-access"
                  className="w-full block"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button
                    data-testid={`button-pricing-${plan.name.toLowerCase()}`}
                    className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-200 mb-8 cursor-pointer ${
                      plan.popular
                        ? "bg-gradient-to-r from-orange-400 to-orange-500 text-white hover:shadow-lg"
                        : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-700"
                    }`}
                  >
                    Solicitar Beta
                  </button>
                </motion.a>

                <div className="space-y-4">
                  {plan.features.map((feature, featureIdx) => (
                    <div key={featureIdx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300 text-sm">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <motion.div 
          className="mt-20 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-0 w-96 h-96 bg-orange-300/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-200/20 rounded-full blur-3xl" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Preguntas Frecuentes
          </h3>
          <div className="space-y-4">
            {[
              {
                q: "¿Puedo cambiar de plan en cualquier momento?",
                a: "Sí, puedes actualizar o cambiar tu plan en cualquier momento desde tu dashboard. Los cambios se efectúan inmediatamente."
              },
              {
                q: "¿Hay período de prueba?",
                a: "Sí, todos nuestros planes pagos incluyen 14 días de prueba gratuita sin necesidad de tarjeta de crédito."
              },
              {
                q: "¿Qué métodos de pago aceptan?",
                a: "Aceptamos tarjetas de crédito (Visa, Mastercard, American Express), billeteras digitales y transferencias bancarias."
              }
            ].map((faq, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800">
                <p className="font-semibold text-gray-900 dark:text-white mb-2">{faq.q}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
