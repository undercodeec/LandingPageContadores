import { useState } from 'react';
import {
  TrendingUp,
  Users,
  Eye,
  MousePointerClick,
  Calendar,
  Download,
  Globe,
  Smartphone,
  Monitor
} from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { DashboardLayout } from './DashboardLayout';

// Mock data
const visitsData = [
  { date: '01 Dic', visitas: 120, leads: 8 },
  { date: '02 Dic', visitas: 180, leads: 12 },
  { date: '03 Dic', visitas: 150, leads: 9 },
  { date: '04 Dic', visitas: 220, leads: 15 },
  { date: '05 Dic', visitas: 190, leads: 11 },
  { date: '06 Dic', visitas: 280, leads: 18 },
  { date: '07 Dic', visitas: 240, leads: 16 },
  { date: '08 Dic', visitas: 310, leads: 22 },
];

const devicesData = [
  { name: 'Desktop', value: 62, color: '#218089' },
  { name: 'Mobile', value: 32, color: '#06b6d4' },
  { name: 'Tablet', value: 6, color: '#134252' },
];

const topPagesData = [
  { page: 'Inicio', visitas: 1245, tasa: '65%' },
  { page: 'Servicios', visitas: 892, tasa: '48%' },
  { page: 'Contacto', visitas: 654, tasa: '72%' },
  { page: 'Sobre Nosotros', visitas: 432, tasa: '38%' },
  { page: 'Blog', visitas: 289, tasa: '25%' },
];

const trafficSourcesData = [
  { source: 'Búsqueda Orgánica', visitors: 45, color: '#10b981' },
  { source: 'Directo', visitors: 30, color: '#3b82f6' },
  { source: 'Redes Sociales', visitors: 15, color: '#ec4899' },
  { source: 'Referidos', visitors: 10, color: '#f59e0b' },
];

export function AnalyticsPage() {
  const [dateRange, setDateRange] = useState('7d');

  const stats = [
    {
      label: 'Total Visitas',
      value: '3,247',
      change: '+12.5%',
      trend: 'up',
      icon: Eye,
      color: 'teal'
    },
    {
      label: 'Nuevos Usuarios',
      value: '1,829',
      change: '+8.2%',
      trend: 'up',
      icon: Users,
      color: 'blue'
    },
    {
      label: 'Leads Generados',
      value: '127',
      change: '+24.3%',
      trend: 'up',
      icon: MousePointerClick,
      color: 'green'
    },
    {
      label: 'Tasa de Conversión',
      value: '3.91%',
      change: '+1.2%',
      trend: 'up',
      icon: TrendingUp,
      color: 'purple'
    },
  ];

  return (
    <DashboardLayout>
      <div className="p-4 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics</h1>
            <p className="text-gray-600">Analiza el rendimiento de tus sitios web</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Date Range Selector */}
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white"
            >
              <option value="24h">Últimas 24 horas</option>
              <option value="7d">Últimos 7 días</option>
              <option value="30d">Últimos 30 días</option>
              <option value="90d">Últimos 90 días</option>
              <option value="1y">Último año</option>
            </select>

            <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all">
              <Download size={18} />
              <span className="hidden sm:inline">Exportar</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                  </div>
                  <span
                    className={`text-sm font-semibold ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Visits Over Time */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-6">Visitas y Leads</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={visitsData}>
                <defs>
                  <linearGradient id="colorVisitas" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#218089" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#218089" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" stroke="#9ca3af" style={{ fontSize: '12px' }} />
                <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="visitas"
                  stroke="#218089"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorVisitas)"
                />
                <Area
                  type="monotone"
                  dataKey="leads"
                  stroke="#06b6d4"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorLeads)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Devices Breakdown */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-6">Dispositivos</h3>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={devicesData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {devicesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-2">
              {devicesData.map((device) => (
                <div key={device.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: device.color }}
                    ></div>
                    <span className="text-sm text-gray-700">{device.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{device.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Traffic Sources */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-6">Fuentes de Tráfico</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={trafficSourcesData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis type="number" stroke="#9ca3af" style={{ fontSize: '12px' }} />
                <YAxis
                  type="category"
                  dataKey="source"
                  stroke="#9ca3af"
                  style={{ fontSize: '12px' }}
                  width={120}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="visitors" radius={[0, 8, 8, 0]}>
                  {trafficSourcesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Top Pages */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-6">Páginas Más Visitadas</h3>
            <div className="space-y-4">
              {topPagesData.map((page, index) => (
                <div key={page.page}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-teal-100 text-teal-700 text-xs font-bold">
                        {index + 1}
                      </span>
                      <span className="text-sm font-medium text-gray-900">{page.page}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-600">{page.visitas} visitas</span>
                      <span className="text-sm font-semibold text-teal-600">{page.tasa}</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-teal-600 to-cyan-600 h-2 rounded-full"
                      style={{ width: page.tasa }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 mb-6">Actividad Reciente</h3>
          <div className="space-y-4">
            {[
              {
                type: 'lead',
                message: 'Nuevo lead desde "Sitio Principal"',
                time: 'Hace 5 minutos',
                email: 'cliente@example.com'
              },
              {
                type: 'visit',
                message: 'Pico de tráfico en "Campaña Fiscal 2024"',
                time: 'Hace 1 hora',
                count: '+45 visitas'
              },
              {
                type: 'conversion',
                message: 'Alta tasa de conversión en "Landing Servicios"',
                time: 'Hace 3 horas',
                rate: '8.2%'
              },
            ].map((activity, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  activity.type === 'lead'
                    ? 'bg-green-100'
                    : activity.type === 'visit'
                    ? 'bg-blue-100'
                    : 'bg-purple-100'
                }`}>
                  {activity.type === 'lead' && <Users className="w-5 h-5 text-green-600" />}
                  {activity.type === 'visit' && <Eye className="w-5 h-5 text-blue-600" />}
                  {activity.type === 'conversion' && <TrendingUp className="w-5 h-5 text-purple-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                  <div className="flex items-center gap-4 mt-1">
                    <p className="text-xs text-gray-500">{activity.time}</p>
                    {activity.email && (
                      <p className="text-xs text-teal-600">{activity.email}</p>
                    )}
                    {activity.count && (
                      <p className="text-xs font-semibold text-blue-600">{activity.count}</p>
                    )}
                    {activity.rate && (
                      <p className="text-xs font-semibold text-purple-600">{activity.rate}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}