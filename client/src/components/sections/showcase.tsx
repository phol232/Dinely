import { PhoneMockup } from "@/components/ui/phone-mockup";
import { Check } from "lucide-react";
import planificacionImg from "@assets/image_1765861420929.png";
import deudaImg from "@assets/Captura_de_pantalla_2025-12-16_a_la(s)_12.03.48_a._m._1765861430513.png";

export function Showcase() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900 overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section 1: Planning */}
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-32">
          <div className="flex-1 order-2 lg:order-1">
             <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-green-200 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20 rounded-full blur-3xl opacity-50 transform -translate-x-10"></div>
                <PhoneMockup 
                  src={planificacionImg}
                  alt="Pantalla de Planificación"
                  className="rotate-3"
                />
             </div>
          </div>
          <div className="flex-1 order-1 lg:order-2">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Planificación que se adapta a tu escala
            </h2>
            <p className="text-lg text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
              Organiza tu futuro financiero con herramientas flexibles. Crea presupuestos, define metas y visualiza tu progreso en tiempo real.
            </p>
            
            <ul className="space-y-4">
              {[
                "Presupuestos inteligentes que aprenden de ti",
                "Seguimiento de metas a largo plazo",
                "Visualización clara de tu progreso"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Section 2: Debt Management */}
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Gestiona tus deudas con inteligencia
            </h2>
            <p className="text-lg text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
              Mantén el control de tus préstamos y tarjetas de crédito. Recibe recordatorios de pago y visualiza tu camino hacia la libertad financiera.
            </p>
            
            <ul className="space-y-4">
               {[
                "Recordatorios automáticos de fechas de pago",
                "Cálculo de intereses y amortización",
                "Estrategias de pago personalizadas"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 dark:text-red-400 shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1">
             <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-red-200 to-orange-100 dark:from-red-900/20 dark:to-orange-900/20 rounded-full blur-3xl opacity-50 transform translate-x-10"></div>
                <PhoneMockup 
                  src={deudaImg}
                  alt="Pantalla de Deudas"
                  className="-rotate-3"
                />
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}