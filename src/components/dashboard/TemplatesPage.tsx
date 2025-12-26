import { DashboardLayout } from './DashboardLayout';
import { useNavigate } from 'react-router-dom';
import { Eye, Edit3, Check } from 'lucide-react';
import { useChatWidget } from '../../contexts/ChatWidgetContext';
import professionalClassicThumb from 'figma:asset/e2e3a5f02a9cc173924dca0ac547961ca0b80a37.png';
import modernMinimalistThumb from 'figma:asset/1b776ff72c3a7bdc407ff7ad869c60193d4763a2.png';
import corporateEliteThumb from 'figma:asset/9160259cb2ce87eb511bff3ba4c66dd324f37faa.png';
import trustBuilderThumb from 'figma:asset/39a38ae7de3c4fb0f327a8659c7cf17968234edc.png';
import executiveProThumb from 'figma:asset/bb36f9148370fd9a26539099b03cbe52139f55f8.png';

const templates = [
  {
    id: 1,
    name: 'Professional Classic',
    category: 'Contador Independiente',
    description: 'Diseño clásico y elegante, perfecto para contadores que buscan proyectar profesionalismo y confianza',
    type: 'professional-classic' as const,
    thumbnail: professionalClassicThumb,
    views: '1.2k',
    features: [
      'Diseño responsivo',
      'Secciones personalizables',
      'Formulario de contacto',
      'SEO optimizado'
    ]
  },
  {
    id: 2,
    name: 'Modern Minimalist',
    category: 'Firma Contable',
    description: 'Diseño minimalista y moderno, ideal para firmas contables que valoran la simplicidad y claridad',
    type: 'modern-minimalist' as const,
    thumbnail: modernMinimalistThumb,
    views: '892',
    features: [
      'Diseño minimalista',
      'Animaciones sutiles',
      'Alta conversión',
      'Carga ultra-rápida'
    ]
  },
  {
    id: 3,
    name: 'Corporate Elite',
    category: 'Consultoría',
    description: 'Diseño corporativo sofisticado para consultorías de alto nivel que buscan impresionar',
    type: 'corporate-elite' as const,
    thumbnail: corporateEliteThumb,
    views: '1.5k',
    features: [
      'Diseño corporativo premium',
      'Múltiples secciones',
      'Galería de servicios',
      'Integración avanzada'
    ]
  },
  {
    id: 4,
    name: 'Trust Builder',
    category: 'Auditoría',
    description: 'Especializada en servicios de auditoría, diseñada para generar máxima confianza y credibilidad',
    type: 'audit' as const,
    thumbnail: trustBuilderThumb,
    views: '743',
    features: [
      'Enfoque en confianza',
      'Sección de certificaciones',
      'Casos de éxito',
      'Testimonios destacados'
    ]
  },
  {
    id: 5,
    name: 'Executive Pro',
    category: 'Multi-servicio',
    description: 'Plantilla completa para contadores que ofrecen servicios múltiples y necesitan flexibilidad',
    type: 'executive-pro' as const,
    thumbnail: executiveProThumb,
    views: '1.0k',
    features: [
      'Multi-servicio',
      'Alta flexibilidad',
      'Diseño adaptable',
      'Optimización completa'
    ]
  }
];

export function TemplatesPage() {
  const navigate = useNavigate();
  const { openChatWithMessage } = useChatWidget();

  const handleEditorClick = (templateType: string, templateName: string) => {
    navigate(`/dashboard/templates/${templateType}/edit`, {
      state: {
        templateType,
        templateName
      }
    });
  };

  const handleCustomDesignRequest = () => {
    openChatWithMessage('Quiero un diseño personalizado para mi sitio web de contabilidad');
  };

  return (
    <DashboardLayout>
      <div className="p-4 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Plantillas</h1>
          <p className="text-gray-600">
            Elige una plantilla profesional para tu landing page y personalízala con nuestro editor visual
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
              <div className="h-56 overflow-hidden relative bg-cover bg-center" style={{ backgroundImage: `url(${template.thumbnail})` }}>
                {/* Hover overlay con estadísticas */}
                <div className="absolute top-4 left-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs text-gray-700">
                  <Eye className="w-3 h-3" />
                  <span>{template.views}</span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold rounded-full">
                    {template.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-bold text-gray-900 text-lg mb-2">{template.name}</h3>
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
                <button
                  onClick={() => handleEditorClick(template.type, template.name)}
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all flex items-center justify-center gap-2"
                >
                  <Edit3 className="w-4 h-4" />
                  Editar con Editor Visual
                </button>
              </div>
            </div>
          ))}

          {/* Custom Design Card */}
          <div className="bg-gradient-to-br from-teal-600 to-cyan-600 rounded-xl p-8 flex flex-col items-center justify-center text-center text-white">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
              <span className="text-2xl">✨</span>
            </div>
            <h3 className="text-xl font-bold mb-2">¿Necesitas algo único?</h3>
            <p className="text-white/90 text-sm mb-6">
              Solicita un diseño completamente personalizado para tu negocio
            </p>
            <button 
              onClick={handleCustomDesignRequest}
              className="px-6 py-3 bg-white text-teal-700 rounded-lg font-bold hover:bg-gray-50 transition-all text-sm"
            >
              Solicita tu Diseño Custom
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
