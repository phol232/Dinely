import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { Showcase } from "@/components/sections/showcase";
import { Security } from "@/components/sections/security";
import { Pricing } from "@/components/sections/pricing";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black font-sans selection:bg-indigo-500/30">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Showcase />
        <Security />
        <Pricing />
        
        {/* Final CTA Section */}
        <section className="py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
          </div>
          <div className="container mx-auto px-6 text-center relative z-10">
            <h2 className="text-5xl font-bold mb-6">Tu Futuro Financiero Comienza Aquí</h2>
            <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">Descarga Dinely hoy y accede a inteligencia artificial que te ayuda a ahorrar, invertir y crecer tu patrimonio de manera inteligente.</p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <a href="https://play.google.com/store/apps/details?id=com.tesis.finan" target="_blank" rel="noopener noreferrer">
                <button data-testid="button-final-cta" className="bg-white text-indigo-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 cursor-pointer flex items-center gap-2">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 13.5h8v8.5H3z M13 3h8v8h-8z M3 3h8v8.5H3z M13 13.5h8V22h-8z"/>
                  </svg>
                  Descargar en Play Store
                </button>
              </a>
              <button data-testid="button-web-demo" className="border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all cursor-pointer">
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