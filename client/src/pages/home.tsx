import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { Showcase } from "@/components/sections/showcase";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black font-sans selection:bg-indigo-500/30">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Showcase />
        
        {/* Testimonials / Social Proof Section */}
        <section className="py-20 border-t border-gray-100 dark:border-gray-800">
          <div className="container mx-auto px-6 text-center">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-8">Confían en nosotros</p>
            <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              {/* Simple SVG Logos for placeholder */}
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-8 w-32 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}