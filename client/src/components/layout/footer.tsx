import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-black border-t border-gray-200 dark:border-gray-800 py-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand Section */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <Link href="/" className="text-2xl font-bold flex items-center gap-2 cursor-pointer">
              <span className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg w-8 h-8 flex items-center justify-center text-white font-bold text-sm">
                D
              </span>
              <span className="font-sans text-gray-900 dark:text-white">Dinely</span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 text-sm text-center md:text-left max-w-xs">
              Beta exclusiva: Inteligencia artificial que revoluciona tus finanzas.
            </p>
          </div>

          {/* CTA Section */}
          <div className="flex flex-col items-center gap-3">
            <p className="text-sm font-semibold text-gray-900 dark:text-white">Acceso Beta Exclusivo</p>
            <a href="#beta-access">
              <button className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white px-6 py-3 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl cursor-pointer">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z"/>
                </svg>
                Solicitar Acceso
              </button>
            </a>
          </div>
        </div>

        {/* Links Section */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 my-12">
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-sm">Producto</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-gray-600 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 text-sm transition-colors">Características</a></li>
              <li><a href="#security" className="text-gray-600 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 text-sm transition-colors">Seguridad</a></li>
              <li><a href="#pricing" className="text-gray-600 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 text-sm transition-colors">Planes</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-sm">Legal</h4>
            <ul className="space-y-2">
              <li><a href="/privacy" className="text-gray-600 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 text-sm transition-colors">Privacidad</a></li>
              <li><a href="/privacy" className="text-gray-600 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 text-sm transition-colors">Términos</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 text-sm transition-colors">Cookies</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4 text-sm">Contacto</h4>
            <ul className="space-y-2">
              <li><a href="mailto:support@dinely.com" className="text-gray-600 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 text-sm transition-colors">Soporte</a></li>
              <li><a href="mailto:hello@dinely.com" className="text-gray-600 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 text-sm transition-colors">Contactanos</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 text-center">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            © 2025 Dinely. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}