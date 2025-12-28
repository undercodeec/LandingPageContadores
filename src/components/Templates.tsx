import { Eye, Edit3 } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TemplatePreviewModal } from './templates/TemplatePreviewModal';
import { useChatWidget } from '../contexts/ChatWidgetContext';
import { useAuth } from '../contexts/AuthContext';
import professionalClassicThumb from 'figma:asset/e2e3a5f02a9cc173924dca0ac547961ca0b80a37.png';
import modernMinimalistThumb from 'figma:asset/1b776ff72c3a7bdc407ff7ad869c60193d4763a2.png';
import corporateEliteThumb from 'figma:asset/9160259cb2ce87eb511bff3ba4c66dd324f37faa.png';
import trustBuilderThumb from 'figma:asset/39a38ae7de3c4fb0f327a8659c7cf17968234edc.png';
import executiveProThumb from 'figma:asset/bb36f9148370fd9a26539099b03cbe52139f55f8.png';

const templates = [
  {
    id: 1,
    name: 'Profesional Classic',
    category: 'Contador Independiente',
    gradient: 'from-slate-600 to-orange-500',
    views: '1.2k',
    type: 'professional-classic' as const
  },
  {
    id: 2,
    name: 'Modern Minimalist',
    category: 'Firma Contable',
    gradient: 'from-cyan-400 to-blue-600',
    views: '892',
    type: 'modern-minimalist' as const
  },
  {
    id: 3,
    name: 'Corporate Elite',
    category: 'Consultoría',
    gradient: 'from-pink-400 to-pink-600',
    views: '1.5k',
    type: 'corporate-elite' as const
  },
  {
    id: 4,
    name: 'Trust Builder',
    category: 'Auditoría',
    gradient: 'from-emerald-400 to-teal-600',
    views: '743',
    type: 'audit' as const
  },
  {
    id: 5,
    name: 'Executive Pro',
    category: 'Multi-servicio',
    gradient: 'from-blue-500 to-cyan-600',
    views: '1.0k',
    type: 'executive-pro' as const
  }
];

export function Templates() {
  const [previewModal, setPreviewModal] = useState<{
    isOpen: boolean;
    templateName: string;
    templateType: 'premium' | 'custom' | 'audit' | 'professional-classic' | 'modern-minimalist' | 'corporate-elite' | 'executive-pro';
  }>({
    isOpen: false,
    templateName: '',
    templateType: 'premium'
  });

  const handlePreview = (template: typeof templates[0]) => {
    setPreviewModal({
      isOpen: true,
      templateName: template.name,
      templateType: template.type
    });
  };

  const closePreview = () => {
    setPreviewModal({
      isOpen: false,
      templateName: '',
      templateType: 'premium'
    });
  };

  const navigate = useNavigate();
  const { openChatWithMessage } = useChatWidget();
  const { isAuthenticated } = useAuth();
  
  const handleCustomDesignRequest = () => {
    openChatWithMessage('Quiero un diseño personalizado para mi sitio web de contabilidad');
  };

  // Función para manejar el clic en el editor visual
  const handleEditorClick = (templateType: string, templateName: string) => {
    // Si el usuario NO está autenticado, redirigir a registro
    if (!isAuthenticated) {
      navigate('/register', {
        state: {
          from: `/dashboard/templates/${templateType}/edit`,
          templateType,
          templateName,
          message: 'Regístrate para usar el Editor Visual'
        }
      });
      return;
    }
    
    // Si está autenticado, ir al editor
    navigate(`/dashboard/templates/${templateType}/edit`, {
      state: {
        templateType,
        templateName
      }
    });
  };

  return (
    <>
      <section id="templates" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block px-4 py-2 bg-teal-50 rounded-full text-teal-700 font-semibold text-sm mb-6">
              Plantillas Premium
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Diseños Probados y Optimizados
            </h2>
            <p className="text-lg text-gray-600">
              Cada plantilla está diseñada pensando en contadores. Optimizadas para conversión y confianza.
            </p>
          </div>

          {/* Templates Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((template) => (
              <div
                key={template.id}
                className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all"
              >
                {/* Preview */}
                <div 
                  className={`relative h-48 p-4 ${
                    template.type === 'professional-classic' || template.type === 'modern-minimalist' || template.type === 'corporate-elite' || template.type === 'audit' || template.type === 'executive-pro'
                      ? 'bg-cover bg-center' 
                      : `bg-gradient-to-br ${template.gradient}`
                  }`}
                  style={
                    template.type === 'professional-classic'
                      ? { backgroundImage: `url(${professionalClassicThumb})` }
                      : template.type === 'modern-minimalist'
                      ? { backgroundImage: `url(${modernMinimalistThumb})` }
                      : template.type === 'corporate-elite'
                      ? { backgroundImage: `url(${corporateEliteThumb})` }
                      : template.type === 'audit'
                      ? { backgroundImage: `url(${trustBuilderThumb})` }
                      : template.type === 'executive-pro'
                      ? { backgroundImage: `url(${executiveProThumb})` }
                      : undefined
                  }
                >
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      onClick={() => handlePreview(template)}
                      className="px-5 py-2 bg-white text-gray-900 rounded-lg font-semibold flex items-center gap-2 hover:bg-gray-100 transition-all"
                    >
                      <Eye className="w-4 h-4" />
                      Vista Previa
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{template.name}</h3>
                      <p className="text-sm text-gray-600">{template.category}</p>
                    </div>
                    <div className="flex items-center gap-1 text-gray-500 text-xs">
                      <Eye className="w-3 h-3" />
                      <span>{template.views}</span>
                    </div>
                  </div>
                  
                  {/* Botón especial "Probar Editor" solo para Professional Classic */}
                  {template.type === 'professional-classic' && (
                    <button 
                      className="w-full mt-3 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all flex items-center justify-center gap-2"
                      onClick={() => handleEditorClick('professional-classic', 'Professional Classic')}
                    >
                      <Edit3 className="w-4 h-4" />
                      🎨 Probar Editor Visual
                    </button>
                  )}
                  
                  {/* Botón especial "Probar Editor" para Modern Minimalist */}
                  {template.type === 'modern-minimalist' && (
                    <button 
                      className="w-full mt-3 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all flex items-center justify-center gap-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditorClick('modern-minimalist', 'Modern Minimalist');
                      }}
                    >
                      <Edit3 className="w-4 h-4" />
                      🎨 Probar Editor Visual
                    </button>
                  )}
                  
                  {/* Botón especial "Probar Editor" para Corporate Elite */}
                  {template.type === 'corporate-elite' && (
                    <button 
                      className="w-full mt-3 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all flex items-center justify-center gap-2"
                      onClick={() => handleEditorClick('corporate-elite', 'Corporate Elite')}
                    >
                      <Edit3 className="w-4 h-4" />
                      🎨 Probar Editor Visual
                    </button>
                  )}
                  
                  {/* Botón especial "Probar Editor" para Trust Builder */}
                  {template.type === 'audit' && (
                    <button 
                      className="w-full mt-3 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all flex items-center justify-center gap-2"
                      onClick={() => handleEditorClick('audit', 'Trust Builder')}
                    >
                      <Edit3 className="w-4 h-4" />
                      🎨 Probar Editor Visual
                    </button>
                  )}
                  
                  {/* Botón especial "Probar Editor" para Executive Pro */}
                  {template.type === 'executive-pro' && (
                    <button 
                      className="w-full mt-3 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all flex items-center justify-center gap-2"
                      onClick={() => handleEditorClick('executive-pro', 'Executive Pro')}
                    >
                      <Edit3 className="w-4 h-4" />
                      🎨 Probar Editor Visual
                    </button>
                  )}
                </div>
              </div>
            ))}

            {/* Custom CTA Card */}
            <div className="bg-gradient-to-br from-teal-600 to-cyan-600 rounded-2xl p-8 flex flex-col items-center justify-center text-center text-white">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="text-xl font-bold mb-2">¿Necesitas algo único?</h3>
              <p className="text-white/90 text-sm mb-6">
                Solicita un diseño completamente personalizado
              </p>
              <button className="px-6 py-3 bg-white text-teal-700 rounded-xl font-bold hover:bg-gray-50 transition-all text-sm" onClick={handleCustomDesignRequest}>
                Solicita tu Diseño Custom
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Preview Modal */}
      <TemplatePreviewModal
        isOpen={previewModal.isOpen}
        onClose={closePreview}
        templateName={previewModal.templateName}
        templateType={previewModal.templateType}
      />
    </>
  );
}