import { ArrowRight, Zap, Shield, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

export function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-700 via-teal-700 to-cyan-700 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 50px, rgba(255,255,255,0.1) 50px, rgba(255,255,255,0.1) 51px), repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(255,255,255,0.1) 50px, rgba(255,255,255,0.1) 51px)'
        }}></div>
      </div>

      <div className="relative max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center px-5 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white font-semibold mb-8">
          ✨ Oferta Especial de Lanzamiento
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
          Comienza Hoy. Crece Mañana. Destaca Siempre.
        </h2>

        <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
          Únete a más de <strong>150+ contadores activos</strong> que ya están generando clientes 24/7. <strong>Tu máquina de conversión lista en 2 minutos.</strong>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link to="/register" className="px-10 py-4 bg-white text-teal-700 rounded-xl font-bold shadow-2xl hover:shadow-3xl hover:scale-105 transition-all inline-flex items-center justify-center gap-2">
            Crear mi Landing Page Ahora
            <ArrowRight className="w-5 h-5" />
          </Link>
          <a href="#templates" className="px-10 py-4 bg-white/10 backdrop-blur-sm border-2 border-white text-white rounded-xl font-bold hover:bg-white/20 transition-all">
            Ver Plantillas
          </a>
        </div>

        {/* Features */}
        <div className="grid sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div className="text-white">
              <div className="font-bold mb-1">Setup Instantáneo</div>
              <div className="text-sm text-white/80">En línea en 2 minutos</div>
            </div>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div className="text-white">
              <div className="font-bold mb-1">100% Seguro</div>
              <div className="text-sm text-white/80">SSL y hosting incluido</div>
            </div>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <div className="text-white">
              <div className="font-bold mb-1">Pago Único</div>
              <div className="text-sm text-white/80">Sin suscripciones</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}