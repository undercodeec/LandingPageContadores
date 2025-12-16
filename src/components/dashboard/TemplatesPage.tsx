import { DashboardLayout } from './DashboardLayout';
import { Link } from 'react-router-dom';
import { Sparkles, Check } from 'lucide-react';

const templates = [
  {
    id: 'template-1',
    name: 'Contador Profesional',
    description: 'Plantilla elegante y profesional para servicios contables',
    category: 'Express',
    price: '$150',
    features: ['Diseño responsivo', 'Formulario de contacto', 'SEO básico'],
    preview: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop'
  },
  {
    id: 'template-2',
    name: 'Asesoría Fiscal',
    description: 'Enfocada en servicios tributarios y declaraciones',
    category: 'Express',
    price: '$150',
    features: ['Diseño responsivo', 'Formulario de contacto', 'SEO básico'],
    preview: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop'
  },
  {
    id: 'template-3',
    name: 'Consultoría Empresarial',
    description: 'Para firmas de consultoría y asesoría corporativa',
    category: 'Premium',
    price: '$500-800',
    features: ['Diseño personalizado', 'Múltiples páginas', 'SEO avanzado', 'Integraciones'],
    preview: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop'
  },
  {
    id: 'template-4',
    name: 'Servicios Integrales',
    description: 'Completa y personalizable para todo tipo de servicios',
    category: 'Premium',
    price: '$800-1200',
    features: ['Diseño personalizado', 'Múltiples páginas', 'SEO avanzado', 'Integraciones'],
    preview: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop'
  },
  {
    id: 'template-5',
    name: 'Estudio Contable',
    description: 'Ideal para estudios contables medianos y grandes',
    category: 'Premium',
    price: '$1200-1500',
    features: ['Diseño personalizado', 'Múltiples páginas', 'SEO avanzado', 'Integraciones'],
    preview: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop'
  },
  {
    id: 'custom',
    name: 'Diseño Personalizado',
    description: 'Creado desde cero específicamente para tu negocio',
    category: 'Custom',
    price: '$2000+',
    features: ['Diseño único', 'Desarrollo a medida', 'Soporte prioritario', 'Todo incluido'],
    preview: null
  },
];

export function TemplatesPage() {
  return (
    <DashboardLayout>
      <div className="p-4 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Plantillas</h1>
          <p className="text-gray-600">
            Elige una plantilla profesional para tu landing page
          </p>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <div
              key={template.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all group"
            >
              {/* Preview Image */}
              <div className="h-56 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden relative">
                {template.preview ? (
                  <img
                    src={template.preview}
                    alt={template.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="bg-gradient-to-r from-teal-600 to-cyan-600 w-full h-full flex items-center justify-center">
                    <Sparkles className="w-20 h-20 text-white" />
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold rounded-full">
                    {template.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-bold text-gray-900 text-lg">{template.name}</h3>
                  <span className="text-teal-600 font-bold whitespace-nowrap ml-2">
                    {template.price}
                  </span>
                </div>

                <p className="text-sm text-gray-600 mb-4">{template.description}</p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {template.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                      <Check size={16} className="text-green-600 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Actions */}
                <Link
                  to="/dashboard/sites/new"
                  state={{ selectedTemplate: template.id }}
                  className="block w-full py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold text-center hover:shadow-lg transition-all"
                >
                  Usar Esta Plantilla
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
