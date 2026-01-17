/**
 * QUICK LINKS SECTION - Pure Display Component
 */

import React from 'react';
import type { PageData } from '../../types';
import { getText, getColor, escapeHtml } from '../../helpers';

interface QuickLinksSectionPureProps {
  data: PageData;
}

// SVG icons as strings for SSR compatibility
const icons = {
  home: `<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>`,
  calculator: `<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>`,
  fileText: `<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>`,
  barChart: `<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>`,
  send: `<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>`,
  phone: `<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>`,
};

const quickLinks = [
  { icon: 'home', labelId: 'quicklink-about', label: 'Nosotros', color: 'bg-blue-500', href: '#sobre-nosotros' },
  { icon: 'calculator', labelId: 'quicklink-services', label: 'Servicios', color: 'bg-blue-600', href: '#servicios' },
  { icon: 'fileText', labelId: 'quicklink-tax-guides', label: 'Guías Tributarias', color: 'bg-blue-500', href: '#guias' },
  { icon: 'barChart', labelId: 'quicklink-resources', label: 'Recursos Contables', color: 'bg-blue-600', href: '#recursos' },
  { icon: 'send', labelId: 'quicklink-consulting', label: 'Consultoría', color: 'bg-blue-500', href: '#consultoria' },
  { icon: 'phone', labelId: 'quicklink-contact', label: 'Contacto', color: 'bg-blue-600', href: '#contacto' },
];

export function QuickLinksSectionPure({ data }: QuickLinksSectionPureProps) {
  const bgColor = getColor(data, 'quicklinks-bg', '#1a3a52');

  return (
    <section style={{ backgroundColor: bgColor }} className="py-4">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickLinks.map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              className="flex items-center gap-3 text-white hover:text-orange-400 transition-colors"
            >
              <div 
                className={`w-10 h-10 ${item.color} rounded-full flex items-center justify-center flex-shrink-0`}
                dangerouslySetInnerHTML={{ __html: icons[item.icon as keyof typeof icons] }}
              />
              <span className="text-sm font-medium">
                {getText(data, item.labelId, item.label)}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default QuickLinksSectionPure;
