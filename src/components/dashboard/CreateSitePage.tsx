import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Check, Sparkles, Layout, Palette, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const templates = [
  {
    id: 'template-1',
    name: 'Contador Profesional',
    description: 'Plantilla elegante para servicios contables',
    category: 'Express',
    price: '$150',
    preview: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
    color: 'teal'
  },
  {
    id: 'template-2',
    name: 'Asesoría Fiscal',
    description: 'Enfocada en servicios tributarios',
    category: 'Express',
    price: '$150',
    preview: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=300&fit=crop',
    color: 'blue'
  },
  {
    id: 'template-3',
    name: 'Consultoría Empresarial',
    description: 'Para firmas de consultoría',
    category: 'Premium',
    price: '$500',
    preview: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    color: 'purple'
  },
  {
    id: 'template-4',
    name: 'Servicios Integrales',
    description: 'Completa y personalizable',
    category: 'Premium',
    price: '$800',
    preview: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
    color: 'cyan'
  },
  {
    id: 'custom',
    name: 'Diseño Personalizado',
    description: 'Creado desde cero para ti',
    category: 'Custom',
    price: '$2000+',
    preview: null,
    color: 'gradient'
  },
];

export function CreateSitePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    template: '',
    siteName: '',
    siteUrl: '',
    businessName: '',
    businessDescription: '',
    services: [] as string[],
    contactEmail: '',
    contactPhone: '',
    colors: {
      primary: '#218089',
      secondary: '#134252',
      accent: '#ff5459'
    }
  });

  const [isCreating, setIsCreating] = useState(false);

  // Detectar si viene con una plantilla preseleccionada desde Templates
  useEffect(() => {
    const selectedTemplate = location.state?.selectedTemplate;
    if (selectedTemplate) {
      // Si viene con plantilla, establecerla y saltar al paso 2
      setFormData(prev => ({ ...prev, template: selectedTemplate.id || selectedTemplate.name }));
      setStep(2);
    }
  }, [location.state]);

  const handleTemplateSelect = (templateId: string) => {
    setFormData({ ...formData, template: templateId });
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);

    // Simulate site creation
    setTimeout(() => {
      setIsCreating(false);
      navigate('/dashboard/sites');
    }, 2000);
  };

  const availableServices = [
    'Contabilidad General',
    'Declaración de Impuestos',
    'Auditoría',
    'Nómina',
    'Consultoría Financiera',
    'Planificación Fiscal',
    'Estados Financieros',
    'Asesoría Empresarial'
  ];

  const toggleService = (service: string) => {
    if (formData.services.includes(service)) {
      setFormData({
        ...formData,
        services: formData.services.filter(s => s !== service)
      });
    } else {
      setFormData({
        ...formData,
        services: [...formData.services, service]
      });
    }
  };

  return (
    <div className="min-h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 lg:px-8 py-6">
          <Link
            to="/dashboard/sites"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-teal-600 transition-colors mb-4"
          >
            <ArrowLeft size={20} />
            Volver a Mis Sitios
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Crear Nuevo Sitio</h1>
          <p className="text-gray-600">Sigue los pasos para crear tu landing page profesional</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            {[
              { num: 1, label: 'Plantilla' },
              { num: 2, label: 'Información' },
              { num: 3, label: 'Personalización' }
            ].map((s, idx) => (
              <div key={s.num} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 ${
                      step >= s.num
                        ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {step > s.num ? <Check size={20} /> : s.num}
                  </div>
                  <span className="text-xs font-medium text-gray-600">{s.label}</span>
                </div>
                {idx < 2 && (
                  <div
                    className={`h-1 flex-1 mx-2 rounded ${
                      step > s.num ? 'bg-teal-600' : 'bg-gray-200'
                    }`}
                  ></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 lg:px-8 py-8">
        {/* Step 1: Template Selection */}
        {step === 1 && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Elige tu Plantilla
              </h2>
              <p className="text-gray-600">
                Selecciona el diseño que mejor se adapte a tu negocio
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {templates.map((template) => (
                <button
                  key={template.id}
                  onClick={() => handleTemplateSelect(template.id)}
                  className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:border-teal-500 hover:shadow-lg transition-all text-left group"
                >
                  {/* Preview */}
                  <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative overflow-hidden">
                    {template.preview ? (
                      <img
                        src={template.preview}
                        alt={template.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="bg-gradient-to-r from-teal-600 to-cyan-600 w-full h-full flex items-center justify-center">
                        <Sparkles className="w-16 h-16 text-white" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all"></div>
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-bold text-gray-900">{template.name}</h3>
                      <span className="text-sm font-bold text-teal-600">{template.price}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                    <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                      {template.category}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Basic Information */}
        {step === 2 && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Información Básica
              </h2>
              <p className="text-gray-600">
                Completa los datos de tu sitio web
              </p>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setStep(3); }} className="max-w-2xl mx-auto space-y-6">
              {/* Site Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre del Sitio *
                </label>
                <input
                  type="text"
                  value={formData.siteName}
                  onChange={(e) => setFormData({ ...formData, siteName: e.target.value })}
                  placeholder="Ej: Mi Consultorio Contable"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              {/* URL */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL del Sitio *
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={formData.siteUrl}
                    onChange={(e) => setFormData({ ...formData, siteUrl: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '') })}
                    placeholder="mi-sitio"
                    required
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                  <span className="text-gray-500">.landingpage.ec</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  Solo letras minúsculas, números y guiones
                </p>
              </div>

              {/* Business Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre del Negocio *
                </label>
                <input
                  type="text"
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  placeholder="Ej: Contabilidad Pérez & Asociados"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              {/* Business Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descripción del Negocio *
                </label>
                <textarea
                  value={formData.businessDescription}
                  onChange={(e) => setFormData({ ...formData, businessDescription: e.target.value })}
                  placeholder="Describe brevemente tus servicios..."
                  required
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                ></textarea>
              </div>

              {/* Services */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Servicios que Ofreces *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {availableServices.map((service) => (
                    <button
                      key={service}
                      type="button"
                      onClick={() => toggleService(service)}
                      className={`px-4 py-2.5 border-2 rounded-lg text-sm font-medium transition-all ${
                        formData.services.includes(service)
                          ? 'border-teal-600 bg-teal-50 text-teal-700'
                          : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email de Contacto *
                  </label>
                  <input
                    type="email"
                    value={formData.contactEmail}
                    onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                    placeholder="contacto@tuempresa.com"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Teléfono de Contacto
                  </label>
                  <input
                    type="tel"
                    value={formData.contactPhone}
                    onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                    placeholder="+593 99 999 9999"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                >
                  Anterior
                </button>
                <button
                  type="submit"
                  disabled={!formData.siteName || !formData.siteUrl || !formData.businessName || formData.services.length === 0}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continuar
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Step 3: Customization */}
        {step === 3 && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Personalización
              </h2>
              <p className="text-gray-600">
                Ajusta los colores de tu marca
              </p>
            </div>

            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
              {/* Color Pickers */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Color Principal
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={formData.colors.primary}
                      onChange={(e) => setFormData({
                        ...formData,
                        colors: { ...formData.colors, primary: e.target.value }
                      })}
                      className="w-16 h-16 rounded-lg cursor-pointer border-2 border-gray-300"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{formData.colors.primary}</p>
                      <p className="text-xs text-gray-500">Botones y enlaces</p>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Color Secundario
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={formData.colors.secondary}
                      onChange={(e) => setFormData({
                        ...formData,
                        colors: { ...formData.colors, secondary: e.target.value }
                      })}
                      className="w-16 h-16 rounded-lg cursor-pointer border-2 border-gray-300"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{formData.colors.secondary}</p>
                      <p className="text-xs text-gray-500">Títulos y headers</p>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Color de Acento
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={formData.colors.accent}
                      onChange={(e) => setFormData({
                        ...formData,
                        colors: { ...formData.colors, accent: e.target.value }
                      })}
                      className="w-16 h-16 rounded-lg cursor-pointer border-2 border-gray-300"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{formData.colors.accent}</p>
                      <p className="text-xs text-gray-500">CTAs principales</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Preview */}
              <div className="bg-white rounded-xl border-2 border-gray-200 p-8">
                <h3 className="font-bold text-gray-900 mb-4">Vista Previa de Colores</h3>
                <div className="space-y-4">
                  <div
                    style={{ backgroundColor: formData.colors.primary }}
                    className="h-20 rounded-lg flex items-center justify-center text-white font-semibold"
                  >
                    Color Principal
                  </div>
                  <div
                    style={{ backgroundColor: formData.colors.secondary }}
                    className="h-20 rounded-lg flex items-center justify-center text-white font-semibold"
                  >
                    Color Secundario
                  </div>
                  <div
                    style={{ backgroundColor: formData.colors.accent }}
                    className="h-20 rounded-lg flex items-center justify-center text-white font-semibold"
                  >
                    Color de Acento
                  </div>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-teal-50 border border-teal-200 rounded-xl p-6">
                <h3 className="font-bold text-teal-900 mb-3">Resumen del Sitio</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Nombre:</span> {formData.siteName}</p>
                  <p><span className="font-medium">URL:</span> {formData.siteUrl}.landingpage.ec</p>
                  <p><span className="font-medium">Negocio:</span> {formData.businessName}</p>
                  <p><span className="font-medium">Servicios:</span> {formData.services.length} seleccionados</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                  disabled={isCreating}
                >
                  Anterior
                </button>
                <button
                  type="submit"
                  disabled={isCreating}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCreating ? 'Creando Sitio...' : 'Crear Sitio'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}