import { Shield, Lock, Eye, Server } from "lucide-react";
import { motion } from "framer-motion";

const securityFeatures = [
  {
    icon: <Lock className="w-8 h-8" />,
    title: "Encriptación de Datos",
    description: "Tus datos están protegidos con encriptación de nivel bancario AES-256. Todos tus movimientos y información financiera están completamente seguros.",
    color: "bg-blue-100 text-blue-600"
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "Autenticación Segura",
    description: "Utilizamos autenticación de dos factores (2FA) y biometría para proteger tu cuenta. Solo tú tienes acceso a tus finanzas.",
    color: "bg-green-100 text-green-600"
  },
  {
    icon: <Eye className="w-8 h-8" />,
    title: "Privacidad Total",
    description: "Nunca compartimos tus datos con terceros sin tu consentimiento. Tu privacidad es nuestra prioridad número uno.",
    color: "bg-orange-100 text-orange-600"
  },
  {
    icon: <Server className="w-8 h-8" />,
    title: "Servidores Seguros",
    description: "Nuestros servidores están certificados ISO 27001 y cumplen con regulaciones financieras internacionales.",
    color: "bg-orange-100 text-orange-600"
  }
];

export function Security() {
  return (
    <section id="security" className="py-24 bg-white dark:bg-black relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Seguridad en Primer Lugar
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Tu dinero y datos están protegidos con tecnología de seguridad de nivel bancario. Confía en Dinely para cuidar tus finanzas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {securityFeatures.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              data-testid={`security-feature-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
              className="p-8 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-900/30 hover:shadow-lg transition-all group"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${feature.color} group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-900/20 border border-orange-200 dark:border-orange-800/50 text-center"
        >
          <p className="text-gray-700 dark:text-gray-300">
            <span className="font-semibold">Certificado y Regulado:</span> Dinely cumple con GDPR, PCI-DSS y regulaciones financieras locales. Tus transacciones están protegidas.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
