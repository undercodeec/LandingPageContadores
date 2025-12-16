import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { 
  Plus,
  TrendingUp,
  Users,
  Eye,
  Globe,
  Settings
} from 'lucide-react';
import { DashboardLayout } from './DashboardLayout';

export function DashboardPage() {
  const { user } = useAuth();

  const stats = [
    { label: 'Sitios Activos', value: '0', icon: Globe, color: 'teal' },
    { label: 'Visitas Totales', value: '0', icon: Eye, color: 'cyan' },
    { label: 'Leads Generados', value: '0', icon: Users, color: 'blue' },
    { label: 'Tasa Conversión', value: '0%', icon: TrendingUp, color: 'green' },
  ];

  const sites: any[] = [];

  return (
    <DashboardLayout>
      <div className="p-4 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Bienvenido, {user?.fullName?.split(' ')[0]} 👋
          </h1>
          <p className="text-gray-600">
            Gestiona tus landing pages desde un solo lugar
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/dashboard/sites/new"
              className="flex-1 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl p-4 flex items-center justify-center gap-2 hover:shadow-lg transition-all"
            >
              <Plus size={20} />
              <span className="font-semibold">Crear Nueva Landing Page</span>
            </Link>
            <Link 
              to="/dashboard/templates"
              className="bg-white border-2 border-gray-300 text-gray-700 rounded-xl p-4 flex items-center justify-center gap-2 hover:border-gray-400 transition-all"
            >
              <Globe size={20} />
              <span className="font-semibold">Ver Plantillas</span>
            </Link>
          </div>
        </div>

        {/* Sites List */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Mis Sitios Web</h2>
            <Link
              to="/dashboard/sites"
              className="text-sm text-teal-600 hover:text-teal-700 font-semibold"
            >
              Ver Todos →
            </Link>
          </div>
          
          <div className="overflow-x-auto">
            {sites.length === 0 ? (
              // Empty State
              <div className="p-12 text-center">
                <Globe className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Aún no tienes sitios web
                </h3>
                <p className="text-gray-600 mb-6">
                  Crea tu primera landing page y empieza a atraer clientes
                </p>
                <Link
                  to="/dashboard/sites/new"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  <Plus size={20} />
                  Crear Mi Primer Sitio
                </Link>
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Sitio
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Estado
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Plantilla
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Visitas
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Leads
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {sites.map((site) => (
                    <tr key={site.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-gray-900">{site.name}</p>
                          <p className="text-sm text-gray-500">{site.url}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          site.status === 'Activo' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {site.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {site.template}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                        {site.visits}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                        {site.leads}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Link
                            to={`/dashboard/sites/${site.id}/edit`}
                            className="p-2 text-teal-600 hover:bg-teal-50 rounded-lg transition-all"
                            title="Editar"
                          >
                            <Eye size={18} />
                          </Link>
                          <Link
                            to="/dashboard/settings"
                            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
                            title="Configuración"
                          >
                            <Settings size={18} />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}