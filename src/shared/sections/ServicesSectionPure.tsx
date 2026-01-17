/**
 * SERVICES SECTION - Pure Display Component
 * 
 * Renders services from both fixed configurations and custom services.
 */

import React from 'react';
import type { PageData, CustomService } from '../../types';
import { getText, getImageUrl, getSectionOrder, escapeHtml } from '../../helpers';

interface ServicesSectionPureProps {
  data: PageData;
}

// Default service configurations
const defaultServices: Record<string, { title: string; desc: string; emoji: string; items: string[] }> = {
  persona: {
    title: 'Persona',
    desc: 'Servicios contables y tributarios personalizados.',
    emoji: '👤',
    items: ['Declaraciones mensuales', 'Contabilidad laboral', 'Declaraciones por tercera edad o discapacidad', 'Devolución de impuestos']
  },
  empresas: {
    title: 'Empresas',
    desc: 'Optimiza tus impuestos y mantén tu contabilidad personal al día.',
    emoji: '🏢',
    items: ['Declaraciones de impuestos', 'Declaraciones por tercera edad o discapacidad', 'Contabilidad laboral individual']
  },
  auditoria: {
    title: 'Auditoría Externa',
    desc: 'Cumple con la Superintendencia de Compañías sin complicaciones.',
    emoji: '🔍',
    items: ['Auditoría externa e interna', 'Auditoría de inventarios', 'Informes de cumplimiento', 'Certificaciones contables']
  },
  legales: {
    title: 'Legales',
    desc: 'Trámites legales contables sin enredos.',
    emoji: '⚖️',
    items: ['Constitución de empresas', 'Reformas societarias', 'Disolución y cierre de RUC']
  },
  devolucion: {
    title: 'Devolución de Impuestos',
    desc: 'Recupera lo que el SRI te debe.',
    emoji: '💰',
    items: ['Devolución por impuesto a la renta', 'Devolución por IVA', 'Gestión de devoluciones por tercera edad o discapacidad']
  },
  supercias: {
    title: 'Supercias',
    desc: 'Evita multas con tus obligaciones ante la Superintendencia.',
    emoji: '📊',
    items: ['Presentación de estados financieros', 'Balances iniciales', 'Revisión de cumplimiento']
  }
};

export function ServicesSectionPure({ data }: ServicesSectionPureProps) {
  // Get services order (user may have reordered them)
  const defaultOrder = ['persona', 'empresas', 'auditoria', 'legales', 'devolucion', 'supercias'];
  const servicesOrder = data.servicesOrder.length > 0 ? data.servicesOrder : defaultOrder;
  
  // Filter deleted sections
  const visibleServices = servicesOrder.filter(id => !data.deletedSections.includes(id));

  const renderService = (serviceId: string) => {
    // Check if it's a custom service
    const customService = data.customServices.find(s => s.id === serviceId);
    if (customService) {
      return renderCustomService(customService);
    }
    
    // Otherwise, render fixed service
    const config = defaultServices[serviceId];
    if (!config) return null;
    
    const title = getText(data, `service-${serviceId}-title`, config.title);
    const desc = getText(data, `service-${serviceId}-desc`, config.desc);
    const imageUrl = getImageUrl(data, `service-${serviceId}-image`, '');
    
    return (
      <div 
        key={serviceId}
        className="bg-gradient-to-br from-[#1a2c5b] to-[#2d4a8c] rounded-2xl shadow-xl p-8 text-white transform transition-all hover:scale-105"
      >
        <div className="flex flex-col items-center mb-6">
          {imageUrl ? (
            <img src={imageUrl} alt={title} className="w-24 h-24 object-contain mb-4" />
          ) : (
            <div className="text-6xl mb-4">{config.emoji}</div>
          )}
          <h3 className="text-2xl font-bold text-center">{title}</h3>
        </div>
        <p className="text-blue-100 text-center mb-4">{desc}</p>
        <ul className="space-y-2 text-sm">
          {config.items.map((item, idx) => {
            const itemText = getText(data, `service-${serviceId}-item-${idx + 1}`, item);
            return (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-blue-300 mt-1">•</span>
                <span className="text-white">{itemText}</span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  };

  const renderCustomService = (service: CustomService) => {
    const imageUrl = data.serviceImages[service.id]?.url || service.imageUrl;
    
    return (
      <div 
        key={service.id}
        className="bg-gradient-to-br from-[#1a2c5b] to-[#2d4a8c] rounded-2xl shadow-xl p-8 text-white transform transition-all hover:scale-105"
      >
        <div className="flex flex-col items-center mb-6">
          {imageUrl ? (
            <img src={imageUrl} alt={service.name} className="w-24 h-24 object-contain mb-4" />
          ) : (
            <div className="text-6xl mb-4">📋</div>
          )}
          <h3 className="text-2xl font-bold text-center">{service.name}</h3>
        </div>
        <p className="text-blue-100 text-center mb-4">{service.description}</p>
        {service.items.length > 0 && (
          <ul className="space-y-2 text-sm">
            {service.items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-blue-300 mt-1">•</span>
                <span className="text-white">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  };

  return (
    <section id="servicios" className="py-16 bg-gradient-to-br from-slate-100 to-blue-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">
          {visibleServices.map(serviceId => renderService(serviceId))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSectionPure;
