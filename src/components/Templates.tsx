import { Eye, Edit3 } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { TemplatePreviewModal } from './templates/TemplatePreviewModal';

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
    gradient: 'from-slate-500 to-slate-700',
    views: '1.5k',
    type: 'custom' as const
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
    type: 'basic' as const
  }
];

export function Templates() {
  const [previewModal, setPreviewModal] = useState<{
    isOpen: boolean;
    templateName: string;
    templateType: 'basic' | 'premium' | 'custom' | 'audit' | 'professional-classic' | 'modern-minimalist';
  }>({
    isOpen: false,
    templateName: '',
    templateType: 'basic'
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
      templateType: 'basic'
    });
  };

  const navigate = useNavigate();
  const { user } = useAuth();

  const handleUseTemplate = (template: typeof templates[0]) => {
    if (user) {
      // Usuario logeado: ir a crear sitio con la plantilla seleccionada
      navigate('/dashboard/sites/new', { 
        state: { selectedTemplate: template } 
      });
    } else {
      // Usuario no logeado: ir a registro
      navigate('/register', { 
        state: { selectedTemplate: template, from: 'templates' } 
      });
    }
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
                <div className={`relative h-48 bg-gradient-to-br ${template.gradient} p-4`}>
                  {/* Mock Browser */}
                  <div className="bg-white rounded-lg p-2 shadow-lg">
                    <div className="flex gap-1.5 mb-2">
                      <div className="w-2 h-2 rounded-full bg-red-400"></div>
                      <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                      <div className="w-2 h-2 rounded-full bg-green-400"></div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-1.5 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-1.5 bg-gray-100 rounded w-1/2"></div>
                      <div className="grid grid-cols-3 gap-1 mt-2">
                        <div className="h-6 bg-gray-100 rounded"></div>
                        <div className="h-6 bg-gray-100 rounded"></div>
                        <div className="h-6 bg-gray-100 rounded"></div>
                      </div>
                    </div>
                  </div>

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
                      onClick={() => navigate('/dashboard/templates/professional-classic/edit', {
                        state: {
                          templateType: 'professional-classic',
                          templateName: 'Professional Classic'
                        }
                      })}
                    >
                      <Edit3 className="w-4 h-4" />
                      🎨 Probar Editor Visual
                    </button>
                  )}
                  
                  {/* Botón especial "Probar Editor" para Modern Minimalist */}
                  {template.type === 'modern-minimalist' && (
                    <button 
                      className="w-full mt-3 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all flex items-center justify-center gap-2"
                      onClick={() => navigate('/dashboard/templates/modern-minimalist/edit', {
                        state: {
                          templateType: 'modern-minimalist',
                          templateName: 'Modern Minimalist'
                        }
                      })}
                    >
                      <Edit3 className="w-4 h-4" />
                      🎨 Probar Editor Visual
                    </button>
                  )}
                  
                  <button 
                    className="w-full mt-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:border-teal-500 hover:text-teal-600 transition-all"
                    onClick={() => handleUseTemplate(template)}
                  >
                    Usar plantilla
                  </button>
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
              <button className="px-6 py-3 bg-white text-teal-700 rounded-xl font-semibold hover:bg-gray-50 transition-all">
                Diseño Custom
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