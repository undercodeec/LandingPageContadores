import { Link } from 'react-router-dom';
import { Home, Search, ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
      <div className="text-center max-w-2xl">
        {/* 404 Illustration */}
        <div className="mb-8">
          <div className="relative">
            <h1 className="text-[150px] sm:text-[200px] font-bold text-gray-200 leading-none">
              404
            </h1>
            <div className="absolute inset-0 flex items-center justify-center">
              <Search className="w-24 h-24 text-teal-600/30" />
            </div>
          </div>
        </div>

        {/* Content */}
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Página No Encontrada
        </h2>
        <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
          Lo sentimos, la página que buscas no existe o ha sido movida.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            <Home size={20} />
            Volver al Inicio
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-gray-400 transition-all"
          >
            <ArrowLeft size={20} />
            Página Anterior
          </button>
        </div>

        {/* Help Links */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-4">Enlaces útiles:</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link to="/" className="text-teal-600 hover:text-teal-700 font-medium">
              Inicio
            </Link>
            <Link to="/login" className="text-teal-600 hover:text-teal-700 font-medium">
              Iniciar Sesión
            </Link>
            <Link to="/register" className="text-teal-600 hover:text-teal-700 font-medium">
              Registro
            </Link>
            <a href="/#features" className="text-teal-600 hover:text-teal-700 font-medium">
              Características
            </a>
            <a href="/#pricing" className="text-teal-600 hover:text-teal-700 font-medium">
              Precios
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
