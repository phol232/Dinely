import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { Showcase } from "@/components/sections/showcase";
import { Security } from "@/components/sections/security";
import { Contact } from "@/components/sections/contact";
import { BetaAccess } from "@/components/sections/beta-access";
import { Pricing } from "@/components/sections/pricing";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black font-sans selection:bg-orange-500/30">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Showcase />
        <Security />
        <Contact />
        <BetaAccess />
        <Pricing />
        
        <section className="py-20 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-400 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
          </div>
          <div className="container mx-auto px-6 text-center relative z-10">
            <h2 className="text-5xl font-bold mb-6">Revoluciona Tu Forma de Gestionar Finanzas</h2>
            <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">Únete a la fase beta exclusiva de Dinely y sé de los primeros en experimentar IA que realmente comprende tus finanzas.</p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <a href="#beta-access">
                <button data-testid="button-final-cta" className="bg-white text-orange-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 cursor-pointer flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z"/>
                  </svg>
                  Solicitar Acceso Beta
                </button>
              </a>
              <button data-testid="button-web-demo" className="border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all cursor-pointer">
                Ver Características
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
