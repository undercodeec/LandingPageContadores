import { Check, X } from 'lucide-react';
import { Button } from './Button';

const features = [
  { name: 'Tiempo de entrega', plantilla: '1-2 minutos', personalizado: '10-30 minutos', custom: '1-2 días' },
  { name: 'Chatbot inteligente', plantilla: true, personalizado: true, custom: true },
  { name: 'Formulario de contacto', plantilla: true, personalizado: true, custom: true },
  { name: 'Analytics básico', plantilla: true, personalizado: true, custom: true },
  { name: 'Responsive design', plantilla: true, personalizado: true, custom: true },
  { name: 'Hosting incluido', plantilla: true, personalizado: true, custom: true },
  { name: 'Diseño personalizado', plantilla: false, personalizado: true, custom: true },
  { name: 'Secciones adicionales', plantilla: false, personalizado: true, custom: true },
  { name: 'Integración APIs', plantilla: false, personalizado: true, custom: true },
  { name: 'Diseño único desde cero', plantilla: false, personalizado: false, custom: true },
  { name: 'Funcionalidades avanzadas', plantilla: false, personalizado: false, custom: true },
  { name: 'Consultoría personalizada', plantilla: false, personalizado: false, custom: true },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-32 bg-[#fcfcf9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[#134252] mb-4">
            Comparación de Planes
          </h2>
          <p className="text-xl text-[#627c7d]">
            Compara las características de cada plan para encontrar la solución perfecta para tu negocio contable.
          </p>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full bg-white rounded-2xl overflow-hidden shadow-lg">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left p-6 bg-gray-50 text-[#134252] font-semibold">
                  Características
                </th>
                <th className="p-6 bg-gradient-to-br from-[#218089] to-[#1a6873] text-white">
                  <div className="text-center">
                    <p className="text-sm mb-2 opacity-90">Plantilla Automática</p>
                    <p className="text-3xl font-bold mb-1">$150</p>
                    <p className="text-xs opacity-80">Pago único</p>
                  </div>
                </th>
                <th className="p-6 bg-gradient-to-br from-[#5e5240] to-[#4a4032] text-white">
                  <div className="text-center">
                    <p className="text-sm mb-2 opacity-90">Personalizado</p>
                    <p className="text-3xl font-bold mb-1">$500-$1,500</p>
                    <p className="text-xs opacity-80">Pago único</p>
                  </div>
                </th>
                <th className="p-6 bg-gradient-to-br from-[#ff5459] to-[#e64449] text-white">
                  <div className="text-center">
                    <p className="text-sm mb-2 opacity-90">Custom Design</p>
                    <p className="text-3xl font-bold mb-1">$2,000+</p>
                    <p className="text-xs opacity-80">Pago único</p>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, index) => (
                <tr
                  key={index}
                  className={`border-b border-gray-100 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}
                >
                  <td className="p-4 text-[#134252] font-medium">
                    {feature.name}
                  </td>
                  <td className="p-4 text-center">
                    {typeof feature.plantilla === 'boolean' ? (
                      feature.plantilla ? (
                        <Check size={24} className="inline-block text-[#20b866]" />
                      ) : (
                        <X size={24} className="inline-block text-gray-300" />
                      )
                    ) : (
                      <span className="text-[#627c7d] text-sm">{feature.plantilla}</span>
                    )}
                  </td>
                  <td className="p-4 text-center">
                    {typeof feature.personalizado === 'boolean' ? (
                      feature.personalizado ? (
                        <Check size={24} className="inline-block text-[#20b866]" />
                      ) : (
                        <X size={24} className="inline-block text-gray-300" />
                      )
                    ) : (
                      <span className="text-[#627c7d] text-sm">{feature.personalizado}</span>
                    )}
                  </td>
                  <td className="p-4 text-center">
                    {typeof feature.custom === 'boolean' ? (
                      feature.custom ? (
                        <Check size={24} className="inline-block text-[#20b866]" />
                      ) : (
                        <X size={24} className="inline-block text-gray-300" />
                      )
                    ) : (
                      <span className="text-[#627c7d] text-sm">{feature.custom}</span>
                    )}
                  </td>
                </tr>
              ))}
              <tr>
                <td className="p-6"></td>
                <td className="p-6 text-center">
                  <Button variant="primary" size="md" className="w-full">
                    Comenzar
                  </Button>
                </td>
                <td className="p-6 text-center">
                  <Button variant="secondary" size="md" className="w-full">
                    Contactar
                  </Button>
                </td>
                <td className="p-6 text-center">
                  <Button variant="secondary" size="md" className="w-full">
                    Contactar
                  </Button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-6">
          {/* Plantilla Card */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="bg-gradient-to-br from-[#218089] to-[#1a6873] text-white p-6 rounded-xl mb-6 text-center">
              <p className="text-sm mb-2 opacity-90">Plantilla Automática</p>
              <p className="text-4xl font-bold mb-1">$150</p>
              <p className="text-xs opacity-80">Pago único</p>
            </div>
            <ul className="space-y-3 mb-6">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center justify-between text-sm">
                  <span className="text-[#134252]">{feature.name}</span>
                  {typeof feature.plantilla === 'boolean' ? (
                    feature.plantilla ? (
                      <Check size={20} className="text-[#20b866]" />
                    ) : (
                      <X size={20} className="text-gray-300" />
                    )
                  ) : (
                    <span className="text-[#627c7d]">{feature.plantilla}</span>
                  )}
                </li>
              ))}
            </ul>
            <Button variant="primary" size="md" className="w-full">
              Comenzar
            </Button>
          </div>

          {/* Personalizado Card */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="bg-gradient-to-br from-[#5e5240] to-[#4a4032] text-white p-6 rounded-xl mb-6 text-center">
              <p className="text-sm mb-2 opacity-90">Personalizado</p>
              <p className="text-4xl font-bold mb-1">$500-$1,500</p>
              <p className="text-xs opacity-80">Pago único</p>
            </div>
            <ul className="space-y-3 mb-6">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center justify-between text-sm">
                  <span className="text-[#134252]">{feature.name}</span>
                  {typeof feature.personalizado === 'boolean' ? (
                    feature.personalizado ? (
                      <Check size={20} className="text-[#20b866]" />
                    ) : (
                      <X size={20} className="text-gray-300" />
                    )
                  ) : (
                    <span className="text-[#627c7d]">{feature.personalizado}</span>
                  )}
                </li>
              ))}
            </ul>
            <Button variant="secondary" size="md" className="w-full">
              Contactar
            </Button>
          </div>

          {/* Custom Card */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="bg-gradient-to-br from-[#ff5459] to-[#e64449] text-white p-6 rounded-xl mb-6 text-center">
              <p className="text-sm mb-2 opacity-90">Custom Design</p>
              <p className="text-4xl font-bold mb-1">$2,000+</p>
              <p className="text-xs opacity-80">Pago único</p>
            </div>
            <ul className="space-y-3 mb-6">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center justify-between text-sm">
                  <span className="text-[#134252]">{feature.name}</span>
                  {typeof feature.custom === 'boolean' ? (
                    feature.custom ? (
                      <Check size={20} className="text-[#20b866]" />
                    ) : (
                      <X size={20} className="text-gray-300" />
                    )
                  ) : (
                    <span className="text-[#627c7d]">{feature.custom}</span>
                  )}
                </li>
              ))}
            </ul>
            <Button variant="secondary" size="md" className="w-full">
              Contactar
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
