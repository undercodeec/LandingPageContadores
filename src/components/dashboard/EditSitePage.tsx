import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Save,
  Eye,
  Monitor,
  Smartphone,
  Palette,
  FileText,
  Settings,
  Image as ImageIcon,
  Type,
  Layout
} from 'lucide-react';

export function EditSitePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'content' | 'design' | 'settings'>('content');
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');

  // Mock site data
  const [siteData, setSiteData] = useState({
    name: 'Sitio Principal',
    url: 'contabilidad-perez.landingpage.ec',
    hero: {
      title: 'Servicios Contables Profesionales en Ecuador',
      subtitle: 'Más de 15 años de experiencia ayudando a empresas a crecer',
      ctaText: 'Solicitar Consulta Gratis',
      ctaLink: '#contacto'
    },
    about: {
      title: 'Sobre Nosotros',
      description: 'Somos una firma de contadores públicos con amplia experiencia en el mercado ecuatoriano.'
    },
    services: [
      { id: 1, title: 'Contabilidad General', description: 'Manejo completo de tu contabilidad' },
      { id: 2, title: 'Declaración de Impuestos', description: 'Cumplimiento tributario garantizado' },
      { id: 3, title: 'Auditoría', description: 'Auditorías internas y externas' }
    ],
    contact: {
      email: 'contacto@contabilidadperez.com',
      phone: '+593 99 999 9999',
      address: 'Quito, Ecuador'
    },
    colors: {
      primary: '#218089',
      secondary: '#134252',
      accent: '#ff5459'
    },
    seo: {
      title: 'Contabilidad Pérez - Servicios Contables en Ecuador',
      description: 'Firma de contadores profesionales en Ecuador con más de 15 años de experiencia',
      keywords: 'contabilidad, ecuador, impuestos, auditoría'
    }
  });

  const handleSave = () => {
    setIsSaving(true);
    // Simulate save
    setTimeout(() => {
      setIsSaving(false);
      alert('Cambios guardados exitosamente');
    }, 1500);
  };

  const handleServiceChange = (id: number, field: string, value: string) => {
    setSiteData({
      ...siteData,
      services: siteData.services.map(service =>
        service.id === id ? { ...service, [field]: value } : service
      )
    });
  };

  const addService = () => {
    setSiteData({
      ...siteData,
      services: [
        ...siteData.services,
        { id: Date.now(), title: 'Nuevo Servicio', description: 'Descripción del servicio' }
      ]
    });
  };

  const removeService = (id: number) => {
    setSiteData({
      ...siteData,
      services: siteData.services.filter(service => service.id !== id)
    });
  };

  return (
    <div className="min-h-full bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                to="/dashboard/sites"
                className="flex items-center gap-2 text-gray-600 hover:text-teal-600 transition-colors"
              >
                <ArrowLeft size={20} />
              </Link>
              <div>
                <h1 className="text-xl font-bold text-gray-900">{siteData.name}</h1>
                <p className="text-sm text-gray-500">{siteData.url}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Preview Mode Toggle */}
              <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setPreviewMode('desktop')}
                  className={`p-2 rounded ${
                    previewMode === 'desktop' ? 'bg-white shadow' : 'text-gray-500'
                  }`}
                >
                  <Monitor size={18} />
                </button>
                <button
                  onClick={() => setPreviewMode('mobile')}
                  className={`p-2 rounded ${
                    previewMode === 'mobile' ? 'bg-white shadow' : 'text-gray-500'
                  }`}
                >
                  <Smartphone size={18} />
                </button>
              </div>

              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all">
                <Eye size={18} />
                <span className="hidden sm:inline">Vista Previa</span>
              </button>

              <button
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
              >
                <Save size={18} />
                {isSaving ? 'Guardando...' : 'Guardar'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6 p-4 lg:p-8">
        {/* Sidebar Tabs */}
        <div className="lg:w-64 space-y-2">
          <button
            onClick={() => setActiveTab('content')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === 'content'
                ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <FileText size={20} />
            <span className="font-medium">Contenido</span>
          </button>

          <button
            onClick={() => setActiveTab('design')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === 'design'
                ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Palette size={20} />
            <span className="font-medium">Diseño</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === 'settings'
                ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Settings size={20} />
            <span className="font-medium">Configuración</span>
          </button>
        </div>

        {/* Editor Content */}
        <div className="flex-1 space-y-6">
          {/* Content Tab */}
          {activeTab === 'content' && (
            <>
              {/* Hero Section */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Type size={20} />
                  Sección Hero
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Título Principal
                    </label>
                    <input
                      type="text"
                      value={siteData.hero.title}
                      onChange={(e) => setSiteData({
                        ...siteData,
                        hero: { ...siteData.hero, title: e.target.value }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subtítulo
                    </label>
                    <input
                      type="text"
                      value={siteData.hero.subtitle}
                      onChange={(e) => setSiteData({
                        ...siteData,
                        hero: { ...siteData.hero, subtitle: e.target.value }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Texto del Botón
                      </label>
                      <input
                        type="text"
                        value={siteData.hero.ctaText}
                        onChange={(e) => setSiteData({
                          ...siteData,
                          hero: { ...siteData.hero, ctaText: e.target.value }
                        })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Enlace del Botón
                      </label>
                      <input
                        type="text"
                        value={siteData.hero.ctaLink}
                        onChange={(e) => setSiteData({
                          ...siteData,
                          hero: { ...siteData.hero, ctaLink: e.target.value }
                        })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Services Section */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <Layout size={20} />
                    Servicios
                  </h3>
                  <button
                    onClick={addService}
                    className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-all text-sm font-medium"
                  >
                    + Agregar Servicio
                  </button>
                </div>

                <div className="space-y-4">
                  {siteData.services.map((service, index) => (
                    <div key={service.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-gray-500">Servicio {index + 1}</span>
                        <button
                          onClick={() => removeService(service.id)}
                          className="text-red-600 hover:text-red-700 text-sm font-medium"
                        >
                          Eliminar
                        </button>
                      </div>
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={service.title}
                          onChange={(e) => handleServiceChange(service.id, 'title', e.target.value)}
                          placeholder="Título del servicio"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                        <textarea
                          value={service.description}
                          onChange={(e) => handleServiceChange(service.id, 'description', e.target.value)}
                          placeholder="Descripción del servicio"
                          rows={2}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                        ></textarea>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Section */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Información de Contacto</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      value={siteData.contact.email}
                      onChange={(e) => setSiteData({
                        ...siteData,
                        contact: { ...siteData.contact, email: e.target.value }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
                    <input
                      type="tel"
                      value={siteData.contact.phone}
                      onChange={(e) => setSiteData({
                        ...siteData,
                        contact: { ...siteData.contact, phone: e.target.value }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Dirección</label>
                    <input
                      type="text"
                      value={siteData.contact.address}
                      onChange={(e) => setSiteData({
                        ...siteData,
                        contact: { ...siteData.contact, address: e.target.value }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Design Tab */}
          {activeTab === 'design' && (
            <>
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Colores de Marca</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Color Principal
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={siteData.colors.primary}
                        onChange={(e) => setSiteData({
                          ...siteData,
                          colors: { ...siteData.colors, primary: e.target.value }
                        })}
                        className="w-16 h-16 rounded-lg cursor-pointer border-2 border-gray-300"
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{siteData.colors.primary}</p>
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
                        value={siteData.colors.secondary}
                        onChange={(e) => setSiteData({
                          ...siteData,
                          colors: { ...siteData.colors, secondary: e.target.value }
                        })}
                        className="w-16 h-16 rounded-lg cursor-pointer border-2 border-gray-300"
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{siteData.colors.secondary}</p>
                        <p className="text-xs text-gray-500">Encabezados</p>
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
                        value={siteData.colors.accent}
                        onChange={(e) => setSiteData({
                          ...siteData,
                          colors: { ...siteData.colors, accent: e.target.value }
                        })}
                        className="w-16 h-16 rounded-lg cursor-pointer border-2 border-gray-300"
                      />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{siteData.colors.accent}</p>
                        <p className="text-xs text-gray-500">CTAs principales</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Color Preview */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-3">Vista Previa</h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div
                      style={{ backgroundColor: siteData.colors.primary }}
                      className="h-24 rounded-lg flex items-center justify-center text-white text-sm font-medium"
                    >
                      Principal
                    </div>
                    <div
                      style={{ backgroundColor: siteData.colors.secondary }}
                      className="h-24 rounded-lg flex items-center justify-center text-white text-sm font-medium"
                    >
                      Secundario
                    </div>
                    <div
                      style={{ backgroundColor: siteData.colors.accent }}
                      className="h-24 rounded-lg flex items-center justify-center text-white text-sm font-medium"
                    >
                      Acento
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <>
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">SEO y Metadatos</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Título SEO
                    </label>
                    <input
                      type="text"
                      value={siteData.seo.title}
                      onChange={(e) => setSiteData({
                        ...siteData,
                        seo: { ...siteData.seo, title: e.target.value }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                      maxLength={60}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      {siteData.seo.title.length}/60 caracteres
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Descripción SEO
                    </label>
                    <textarea
                      value={siteData.seo.description}
                      onChange={(e) => setSiteData({
                        ...siteData,
                        seo: { ...siteData.seo, description: e.target.value }
                      })}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                      maxLength={160}
                    ></textarea>
                    <p className="text-xs text-gray-500 mt-1">
                      {siteData.seo.description.length}/160 caracteres
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Palabras Clave
                    </label>
                    <input
                      type="text"
                      value={siteData.seo.keywords}
                      onChange={(e) => setSiteData({
                        ...siteData,
                        seo: { ...siteData.seo, keywords: e.target.value }
                      })}
                      placeholder="palabra1, palabra2, palabra3"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Configuración del Sitio</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre del Sitio
                    </label>
                    <input
                      type="text"
                      value={siteData.name}
                      onChange={(e) => setSiteData({ ...siteData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      URL del Sitio
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={siteData.url.split('.')[0]}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                        disabled
                      />
                      <span className="text-gray-500">.landingpage.ec</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      La URL no se puede cambiar después de la creación
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
