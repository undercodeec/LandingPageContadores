/**
 * FOOTER SECTION - Pure Display Component
 */

import React from 'react';
import type { PageData } from '../../types';
import { getText, getImageUrl, getColor, escapeHtml } from '../../helpers';

interface FooterSectionPureProps {
  data: PageData;
}

export function FooterSectionPure({ data }: FooterSectionPureProps) {
  const footerBg = getColor(data, 'pc-footer-bg', '#0f1f2e');
  const footerDescription = getText(data, 'pc-footer-description', 'Firma contable especializada con más de 15 años de experiencia brindando servicios de excelencia en contabilidad, tributación y asesoría financiera.');
  const footerLinksTitle = getText(data, 'pc-footer-links-title', 'Enlaces Rápidos');
  const footerContactTitle = getText(data, 'pc-footer-contact-title', 'Contacto');
  const footerAddress = getText(data, 'pc-footer-address', 'Av. Principal 123, Edificio Corporativo, Piso 5, Quito, Ecuador');
  const footerPhone = getText(data, 'pc-footer-phone', '+593 99 999 9999');
  const footerEmail = getText(data, 'pc-footer-email', 'info@goldlinecpa.com');
  const footerCopyright = getText(data, 'pc-footer-copyright', '© 2024 Goldline & Company CPA PC. Todos los derechos reservados.');
  
  const footerLogoUrl = getImageUrl(data, 'pc-footer-logo', '');

  return (
    <footer style={{ backgroundColor: footerBg }} className="text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Column 1: About */}
          <div>
            {footerLogoUrl && (
              <img src={footerLogoUrl} alt="Logo" className="w-48 h-auto mb-4" />
            )}
            <p className="text-gray-400 text-sm leading-relaxed">
              {footerDescription}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-4">{footerLinksTitle}</h4>
            <div className="space-y-2">
              <a href="#servicios" className="text-gray-400 hover:text-white transition-colors block text-sm">
                {getText(data, 'pc-footer-link-1', '→ Servicios')}
              </a>
              <a href="#sobre-nosotros" className="text-gray-400 hover:text-white transition-colors block text-sm">
                {getText(data, 'pc-footer-link-2', '→ Sobre Nosotros')}
              </a>
              <a href="#contacto" className="text-gray-400 hover:text-white transition-colors block text-sm">
                {getText(data, 'pc-footer-link-3', '→ Contacto')}
              </a>
              <a href="#blog" className="text-gray-400 hover:text-white transition-colors block text-sm">
                {getText(data, 'pc-footer-link-4', '→ Blog')}
              </a>
            </div>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="text-xl font-bold mb-4">{footerContactTitle}</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <span className="text-teal-400 mt-1">📍</span>
                <p className="text-gray-400 text-sm">{footerAddress}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-teal-400">📞</span>
                <p className="text-gray-400 text-sm">{footerPhone}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-teal-400">✉️</span>
                <p className="text-gray-400 text-sm">{footerEmail}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-gray-700">
          <p className="text-center text-gray-400 text-sm">
            {footerCopyright}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default FooterSectionPure;
