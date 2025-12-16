import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { Showcase } from "@/components/sections/showcase";
import { Pricing } from "@/components/sections/pricing";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black font-sans selection:bg-indigo-500/30">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Showcase />
        <Pricing />
        
        {/* Final CTA Section */}
        <section className="py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
          </div>
          <div className="container mx-auto px-6 text-center relative z-10">
            <h2 className="text-5xl font-bold mb-6">Comienza Hoy Mismo</h2>
            <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">Únete a miles de usuarios que ya están controlando sus finanzas con Dinely. La prueba es completamente gratis por 14 días.</p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <button data-testid="button-final-cta" className="bg-white text-indigo-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
                Descargar Gratis
              </button>
              <button data-testid="button-web-demo" className="border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
                Ver Demo Web
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}