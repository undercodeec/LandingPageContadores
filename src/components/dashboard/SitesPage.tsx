import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Eye,
  Edit,
  Trash2,
  ExternalLink,
  Search,
  Filter,
  MoreVertical,
  Copy,
  Globe,
  Download,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { DashboardLayout } from './DashboardLayout';
import { useAuth } from '../../contexts/AuthContext';
import { getUserSites, deleteSite, duplicateSite, getDownloadZipUrl, Site } from '../../services/siteService';

// Mapeo de estados del backend a español
const statusMap: Record<Site['status'], { label: string; color: string }> = {
  draft: { label: 'Borrador', color: 'bg-gray-100 text-gray-800' },
  build_ready: { label: 'Listo', color: 'bg-green-100 text-green-800' },
  deploying: { label: 'Publicando', color: 'bg-yellow-100 text-yellow-800' },
  published: { label: 'Publicado', color: 'bg-green-100 text-green-900' },
  archived: { label: 'Archivado', color: 'bg-gray-100 text-gray-600' },
};

// Sitios de ejemplo para modo demo
const demoSites: Site[] = [
  {
    id: 'demo-site-1',
    user_id: 'demo-user',
    name: 'Estudio Contable Pérez',
    template_id: 'modern-minimalist',
    status: 'published',
    content: { templateName: 'modern-minimalist' },
    build_url: null,
    build_generated_at: null,
    domain: 'estudio-perez.landingpage.ec',
    custom_domain: null,
    updated_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'demo-site-2',
    user_id: 'demo-user',
    name: 'Asesoría Tributaria Profesional',
    template_id: 'corporate-elite',
    status: 'draft',
    content: { templateName: 'corporate-elite' },
    build_url: null,
    build_generated_at: null,
    domain: null,
    custom_domain: null,
    updated_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'demo-site-3',
    user_id: 'demo-user',
    name: 'Contadores Asociados S.A.',
    template_id: 'executive-pro',
    status: 'build_ready',
    content: { templateName: 'executive-pro' },
    build_url: '/builds/demo-site-3/index.html',
    build_generated_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    domain: 'contadores-asociados.landingpage.ec',
    custom_domain: null,
    updated_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export function SitesPage() {
  const { user } = useAuth();
  const [sites, setSites] = useState<Site[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('Todos');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [siteToDelete, setSiteToDelete] = useState<string | null>(null);
  const [isDuplicating, setIsDuplicating] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Detectar si es usuario demo
  const isDemoUser = user?.id?.startsWith('demo-user') || false;

  // Cargar sitios del usuario
  useEffect(() => {
    const loadSites = async () => {
      if (!user?.id) {
        setIsLoading(false);
        return;
      }
      
      setIsLoading(true);
      setError(null);

      // Si es usuario demo, usar datos mock
      if (isDemoUser) {
        // Simular carga
        await new Promise(resolve => setTimeout(resolve, 500));
        setSites(demoSites);
        setIsLoading(false);
        return;
      }

      // Usuario real - llamar a la API
      const result = await getUserSites(user.id);
      
      if (result.success && result.sites) {
        setSites(result.sites);
      } else {
        setError(result.error || 'Error al cargar sitios');
      }
      setIsLoading(false);
    };
    
    loadSites();
  }, [user?.id, isDemoUser]);

  // Filter sites
  const filteredSites = sites.filter((site) => {
    const matchesSearch = site.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (site.domain || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (site.custom_domain || '').toLowerCase().includes(searchTerm.toLowerCase());
    
    // Mapear el filtro español al status del backend
    let statusFilter = filterStatus;
    if (filterStatus === 'Borrador') statusFilter = 'draft';
    if (filterStatus === 'Activo') statusFilter = 'published';
    if (filterStatus === 'Pausado') statusFilter = 'archived';
    
    const matchesFilter = filterStatus === 'Todos' || site.status === statusFilter;
    return matchesSearch && matchesFilter;
  });

  // Delete site
  const handleDeleteSite = (id: string) => {
    setSiteToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!siteToDelete) return;
    
    setIsDeleting(true);

    // Si es usuario demo, solo eliminar del estado local
    if (isDemoUser) {
      await new Promise(resolve => setTimeout(resolve, 300)); // Simular delay
      setSites(sites.filter(site => site.id !== siteToDelete));
      setShowDeleteModal(false);
      setSiteToDelete(null);
      setIsDeleting(false);
      return;
    }

    // Usuario real - llamar a la API
    const result = await deleteSite(siteToDelete);
    
    if (result.success) {
      setSites(sites.filter(site => site.id !== siteToDelete));
      setShowDeleteModal(false);
      setSiteToDelete(null);
    } else {
      alert(result.error || 'Error al eliminar el sitio');
    }
    setIsDeleting(false);
  };

  // Duplicate site
  const handleDuplicateSite = async (id: string) => {
    if (!user?.id) return;
    
    setIsDuplicating(id);

    // Si es usuario demo, duplicar solo en el estado local
    if (isDemoUser) {
      await new Promise(resolve => setTimeout(resolve, 500)); // Simular delay
      const siteToDuplicate = sites.find(s => s.id === id);
      if (siteToDuplicate) {
        const newSite: Site = {
          ...siteToDuplicate,
          id: 'demo-site-' + Date.now(),
          name: `${siteToDuplicate.name} (Copia)`,
          status: 'draft',
          build_url: null,
          build_generated_at: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        setSites([newSite, ...sites]);
      }
      setIsDuplicating(null);
      return;
    }

    // Usuario real - llamar a la API
    const result = await duplicateSite(id, user.id);
    
    if (result.success && result.data) {
      setSites([result.data, ...sites]);
    } else {
      alert(result.error || 'Error al duplicar el sitio');
    }
    setIsDuplicating(null);
  };

  // Descargar ZIP
  const handleDownloadZip = (siteId: string) => {
    const url = getDownloadZipUrl(siteId);
    window.open(url, '_blank');
  };

  // Obtener URL del sitio
  const getSiteUrl = (site: Site): string | null => {
    return site.custom_domain || site.domain || null;
  };

  // Obtener nombre de la plantilla
  const getTemplateName = (site: Site): string => {
    return (site.content as any)?.templateName || 'Sin plantilla';
  };

  // Estadísticas (placeholder por ahora)
  const stats = [
    { label: 'Total Sitios', value: sites.length },
    { label: 'Sitios Publicados', value: sites.filter(s => s.status === 'published').length },
    { label: 'Borradores', value: sites.filter(s => s.status === 'draft').length },
    { label: 'Listos para Publicar', value: sites.filter(s => s.status === 'build_ready').length },
  ];

  return (
    <DashboardLayout>
      <div className="p-4 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Mis Sitios Web</h1>
          <p className="text-gray-600">Gestiona todas tus landing pages desde un solo lugar</p>
        </div>

        {/* Demo Mode Banner */}
        {isDemoUser && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-blue-900 mb-1">Modo Demo Activo</h4>
              <p className="text-sm text-blue-700">
                Estás viendo sitios de ejemplo. Para gestionar sitios reales, crea una cuenta completa.
              </p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl p-6 border border-gray-200">
              <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Actions Bar */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4 justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar sitios..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            {/* Filter & Create */}
            <div className="flex gap-3">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option>Todos</option>
                <option>Borrador</option>
                <option>Activo</option>
                <option>Pausado</option>
              </select>

              <Link
                to="/dashboard/templates"
                className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all whitespace-nowrap"
              >
                <Plus size={20} />
                <span className="hidden sm:inline">Crear Sitio</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden animate-pulse"
              >
                <div className="h-40 bg-gray-200"></div>
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                  <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <div className="h-12 bg-gray-200 rounded"></div>
                    <div className="h-12 bg-gray-200 rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredSites.length > 0 ? (
          /* Sites Grid */
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredSites.map((site) => {
              const siteUrl = getSiteUrl(site);
              const templateName = getTemplateName(site);
              const statusInfo = statusMap[site.status];
              const canDownload = site.build_url || site.status === 'build_ready' || site.status === 'published';

              return (
                <div
                  key={site.id}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all"
                >
                  {/* Preview Image */}
                  <div className="h-40 bg-gradient-to-br from-teal-50 to-cyan-50 flex items-center justify-center border-b border-gray-200">
                    <Globe className="w-16 h-16 text-teal-300" />
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    {/* Status Badge */}
                    <div className="flex items-start justify-between mb-3">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}
                      >
                        {statusInfo.label}
                      </span>
                      <span className="text-xs text-gray-500">{templateName}</span>
                    </div>

                    {/* Title & URL */}
                    <h3 className="font-bold text-gray-900 mb-1">{site.name}</h3>
                    {siteUrl ? (
                      <a
                        href={`https://${siteUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-teal-600 hover:text-teal-700 flex items-center gap-1 mb-4"
                      >
                        {siteUrl}
                        <ExternalLink size={12} />
                      </a>
                    ) : (
                      <p className="text-sm text-gray-400 mb-4">Sin dominio asignado</p>
                    )}

                    {/* Stats - Placeholder por ahora */}
                    <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-gray-200">
                      <div>
                        <p className="text-xs text-gray-500">Estado</p>
                        <p className="text-sm font-semibold text-gray-900">{statusInfo.label}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Plantilla</p>
                        <p className="text-sm font-semibold text-gray-900 truncate">{templateName}</p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 mb-2">
                      <Link
                        to={`/dashboard/templates/${templateName}/edit`}
                        state={{ 
                          siteId: site.id, 
                          templateType: templateName 
                        }}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-teal-50 text-teal-700 rounded-lg hover:bg-teal-100 transition-all"
                      >
                        <Edit size={16} />
                        <span className="text-sm font-medium">Editar</span>
                      </Link>
                      <button
                        onClick={() => handleDuplicateSite(site.id)}
                        disabled={isDuplicating === site.id}
                        className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all disabled:opacity-50"
                        title="Duplicar"
                      >
                        {isDuplicating === site.id ? (
                          <Loader2 size={16} className="text-gray-600 animate-spin" />
                        ) : (
                          <Copy size={16} className="text-gray-600" />
                        )}
                      </button>
                      <button
                        onClick={() => handleDeleteSite(site.id)}
                        className="p-2 border border-red-300 rounded-lg hover:bg-red-50 transition-all"
                        title="Eliminar"
                      >
                        <Trash2 size={16} className="text-red-600" />
                      </button>
                    </div>

                    {/* Download Button */}
                    {canDownload && (
                      <button
                        onClick={() => handleDownloadZip(site.id)}
                        className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-all"
                      >
                        <Download size={16} />
                        <span className="text-sm font-medium">Descargar ZIP</span>
                      </button>
                    )}

                    {/* Meta Info */}
                    <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
                      Actualizado: {new Date(site.updated_at).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          // Empty State
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <Globe className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {searchTerm || filterStatus !== 'Todos'
                ? 'No se encontraron sitios'
                : 'Aún no tienes sitios web'}
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || filterStatus !== 'Todos'
                ? 'Intenta cambiar los filtros de búsqueda'
                : 'Crea tu primera landing page y empieza a atraer clientes'}
            </p>
            {!searchTerm && filterStatus === 'Todos' && (
              <Link
                to="/dashboard/templates"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                <Plus size={20} />
                Crear Mi Primer Sitio
              </Link>
            )}
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-6 max-w-md w-full">
              <h3 className="text-xl font-bold text-gray-900 mb-2">¿Eliminar sitio?</h3>
              <p className="text-gray-600 mb-6">
                Esta acción no se puede deshacer. El sitio y todos sus datos serán eliminados permanentemente.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  disabled={isDeleting}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmDelete}
                  disabled={isDeleting}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isDeleting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Eliminando...
                    </>
                  ) : (
                    'Eliminar'
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}