import { useState } from 'react';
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
  Globe
} from 'lucide-react';
import { DashboardLayout } from './DashboardLayout';

// Mock data
const mockSites: any[] = [];

export function SitesPage() {
  const [sites, setSites] = useState(mockSites);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('Todos');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [siteToDelete, setSiteToDelete] = useState<string | null>(null);

  // Filter sites
  const filteredSites = sites.filter((site) => {
    const matchesSearch = site.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         site.url.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'Todos' || site.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  // Delete site
  const handleDeleteSite = (id: string) => {
    setSiteToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (siteToDelete) {
      setSites(sites.filter(site => site.id !== siteToDelete));
      setShowDeleteModal(false);
      setSiteToDelete(null);
    }
  };

  // Duplicate site
  const handleDuplicateSite = (id: string) => {
    const siteToDuplicate = sites.find(s => s.id === id);
    if (siteToDuplicate) {
      const newSite = {
        ...siteToDuplicate,
        id: Date.now().toString(),
        name: `${siteToDuplicate.name} (Copia)`,
        url: `${siteToDuplicate.url.split('.')[0]}-copia.landingpage.ec`,
        status: 'Borrador',
        visits: 0,
        leads: 0,
        createdAt: new Date().toISOString().split('T')[0],
        lastUpdated: new Date().toISOString().split('T')[0]
      };
      setSites([newSite, ...sites]);
    }
  };

  const stats = [
    { label: 'Total Sitios', value: sites.length },
    { label: 'Sitios Activos', value: sites.filter(s => s.status === 'Activo').length },
    { label: 'Total Visitas', value: sites.reduce((sum, s) => sum + s.visits, 0).toLocaleString() },
    { label: 'Total Leads', value: sites.reduce((sum, s) => sum + s.leads, 0) },
  ];

  return (
    <DashboardLayout>
      <div className="p-4 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Mis Sitios Web</h1>
          <p className="text-gray-600">Gestiona todas tus landing pages desde un solo lugar</p>
        </div>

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
                <option>Activo</option>
                <option>Borrador</option>
                <option>Pausado</option>
              </select>

              <Link
                to="/dashboard/sites/new"
                className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all whitespace-nowrap"
              >
                <Plus size={20} />
                <span className="hidden sm:inline">Crear Sitio</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Sites Grid */}
        {filteredSites.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredSites.map((site) => (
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
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        site.status === 'Activo'
                          ? 'bg-green-100 text-green-800'
                          : site.status === 'Borrador'
                          ? 'bg-gray-100 text-gray-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {site.status}
                    </span>
                    <span className="text-xs text-gray-500">{site.template}</span>
                  </div>

                  {/* Title & URL */}
                  <h3 className="font-bold text-gray-900 mb-1">{site.name}</h3>
                  <a
                    href={`https://${site.url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-teal-600 hover:text-teal-700 flex items-center gap-1 mb-4"
                  >
                    {site.url}
                    <ExternalLink size={12} />
                  </a>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-gray-200">
                    <div>
                      <p className="text-xs text-gray-500">Visitas</p>
                      <p className="text-lg font-bold text-gray-900">{site.visits.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Leads</p>
                      <p className="text-lg font-bold text-gray-900">{site.leads}</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Link
                      to={`/dashboard/sites/${site.id}/edit`}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-teal-50 text-teal-700 rounded-lg hover:bg-teal-100 transition-all"
                    >
                      <Edit size={16} />
                      <span className="text-sm font-medium">Editar</span>
                    </Link>
                    <button
                      onClick={() => handleDuplicateSite(site.id)}
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                      title="Duplicar"
                    >
                      <Copy size={16} className="text-gray-600" />
                    </button>
                    <button
                      onClick={() => handleDeleteSite(site.id)}
                      className="p-2 border border-red-300 rounded-lg hover:bg-red-50 transition-all"
                      title="Eliminar"
                    >
                      <Trash2 size={16} className="text-red-600" />
                    </button>
                  </div>

                  {/* Meta Info */}
                  <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
                    Actualizado: {new Date(site.lastUpdated).toLocaleDateString('es-ES')}
                  </div>
                </div>
              </div>
            ))}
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
                to="/dashboard/sites/new"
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
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}