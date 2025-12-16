import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { motion } from "framer-motion";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-white dark:bg-black font-sans selection:bg-orange-500/30">
      <Navbar />
      <main className="pt-32">
        <section className="py-24 bg-gradient-to-b from-orange-50 to-white dark:from-orange-950/10 dark:to-black">
          <div className="container mx-auto px-6 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-12"
            >
              <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Política de Privacidad
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Última actualización: {new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="prose prose-invert max-w-none text-gray-600 dark:text-gray-400 space-y-8"
            >
              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  1. Introducción
                </h2>
                <p>
                  En Dinely ("nosotros", "nuestro" o "nos"), proteger tu privacidad es fundamental. Esta Política de Privacidad explica cómo recopilamos, usamos, divulgamos y resguardamos tu información cuando usas nuestra aplicación móvil Dinely.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  2. Información que Recopilamos
                </h2>
                <p className="mb-3">Recopilamos información de varias formas:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Información de registro: nombre, email, contraseña</li>
                  <li>Datos financieros: transacciones, ingresos, gastos, inversiones</li>
                  <li>Información de dispositivo: tipo de dispositivo, sistema operativo</li>
                  <li>Datos de uso: cómo interactúas con la aplicación</li>
                  <li>Información de ubicación: opcional para personalización</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  3. Cómo Usamos Tu Información
                </h2>
                <p className="mb-3">Usamos la información que recopilamos para:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Proporcionar, mantener y mejorar nuestros servicios</li>
                  <li>Procesar transacciones y enviar información relacionada</li>
                  <li>Enviar actualizaciones de seguridad y notificaciones importantes</li>
                  <li>Personalizar tu experiencia y proporcionar recomendaciones</li>
                  <li>Cumplir con obligaciones legales y regulatorias</li>
                  <li>Prevenir fraude y actividades maliciosas</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  4. Seguridad de Datos
                </h2>
                <p>
                  Implementamos medidas de seguridad técnicas, administrativas y físicas para proteger tu información personal. Tus datos se cifran con AES-256 durante la transmisión y almacenamiento. Sin embargo, ningún sistema de seguridad es infalible.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  5. Compartir Información
                </h2>
                <p className="mb-3">No compartimos tu información personal con terceros sin tu consentimiento, excepto:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Con proveedores de servicios que nos ayudan a operar</li>
                  <li>Cuando sea requerido por ley</li>
                  <li>Para proteger derechos y seguridad de Dinely</li>
                  <li>Con socios de análisis (datos anónimos)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  6. Retención de Datos
                </h2>
                <p>
                  Retenemos tu información mientras tu cuenta esté activa. Puedes solicitar la eliminación de tu cuenta en cualquier momento, y eliminaremos tu información dentro de 30 días, excepto donde sea requerido retenerla por ley.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  7. Tus Derechos
                </h2>
                <p className="mb-3">Tienes derechos que incluyen:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Acceso a tus datos personales</li>
                  <li>Corregir información inexacta</li>
                  <li>Solicitar la eliminación de tu información</li>
                  <li>Portabilidad de datos</li>
                  <li>Oponerme al procesamiento de datos</li>
                </ul>
              </section>

              <section className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-6 border border-orange-200 dark:border-orange-800/50">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Contacto</h3>
                <p className="text-sm">
                  Si tienes preguntas sobre esta Política de Privacidad, contáctanos en: <a href="mailto:privacy@dinely.com" className="text-orange-600 dark:text-orange-400 hover:underline">privacy@dinely.com</a>
                </p>
              </section>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
