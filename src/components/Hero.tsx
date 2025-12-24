import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Hero() {
  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-200 rounded-full text-teal-700 text-sm font-medium mb-6">
            🚀 TRANSFORMACIÓN DIGITAL PARA CONTADORES
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">TU MÁQUINA DE GENERAR CLIENTES</span>
          </h1>

          {/* Description */}
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Los contadores exitosos ya lo saben: sin presencia digital profesional, eres INVISIBLE ante tus clientes ideales. Cada día sin una landing page optimizada es dinero que no llega a tu bolsillo.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/register" className="px-8 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all inline-flex items-center justify-center gap-2 uppercase">
              ASEGURA TU PÁGINA HOY
              <ArrowRight size={20} />
            </Link>
            <a href="#pricing" className="px-8 py-4 bg-white border-2 border-teal-600 text-teal-700 rounded-xl font-bold hover:bg-teal-50 transition-all uppercase">
              INVIERTE EN TU CRECIMIENTO AHORA
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto mb-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600 mb-1">2 minutos</div>
              <div className="text-gray-600">Setup rápido</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600 mb-1">150+</div>
              <div className="text-gray-600">Contadores Activos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600 mb-1">98%</div>
              <div className="text-gray-600">Clientes Satisfechos</div>
            </div>
          </div>
          
          {/* Subtítulo persuasivo */}
          <p className="text-base text-gray-600 italic">
            Cada contador necesita una máquina de generar clientes disponible 24/7
          </p>
        </div>
      </div>
    </section>
  );
}