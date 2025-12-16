import { Shield, Zap, Award, HeadphonesIcon } from 'lucide-react';

const benefits = [
  {
    icon: Zap,
    title: 'Rápido y Eficiente',
    description: 'Tu sitio web listo en minutos, no semanas. Tecnología automatizada que no sacrifica calidad.'
  },
  {
    icon: Shield,
    title: 'Seguro y Confiable',
    description: 'Certificado SSL incluido, hosting seguro y cumplimiento con estándares de privacidad de datos.'
  },
  {
    icon: Award,
    title: 'Diseño Profesional',
    description: 'Plantillas diseñadas específicamente para contadores por expertos en diseño web.'
  },
  {
    icon: HeadphonesIcon,
    title: 'Soporte Dedicado',
    description: 'Equipo de soporte técnico disponible para ayudarte cuando lo necesites.'
  }
];

const stats = [
  { value: '150+', label: 'Contadores Satisfechos' },
  { value: '98%', label: 'Tasa de Satisfacción' },
  { value: '2 min', label: 'Tiempo Promedio' },
  { value: '24/7', label: 'Disponibilidad' }
];

export function Trust() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-[#218089] to-[#1a6873] text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2">{stat.value}</div>
              <div className="text-white/80 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-white mb-4">
            Por Qué Elegirnos
          </h2>
          <p className="text-xl text-white/90">
            Combinamos tecnología de punta con diseño profesional para ofrecerte la mejor solución del mercado
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                  <Icon size={24} className="text-white" />
                </div>
                <h4 className="text-white mb-2">{benefit.title}</h4>
                <p className="text-white/80 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Testimonial */}
        <div className="mt-20 max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 lg:p-12">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-3xl font-bold">
                  MR
                </div>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-lg text-white/90 mb-4 italic">
                  "Como contador independiente, necesitaba una presencia web profesional pero no tenía tiempo ni presupuesto para un desarrollo largo. LandingPage.ec me dio exactamente lo que necesitaba en menos de 3 minutos. Mis clientes están impresionados."
                </p>
                <div>
                  <p className="text-white font-semibold">María Rodríguez</p>
                  <p className="text-white/70 text-sm">Contadora Independiente, Quito</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
