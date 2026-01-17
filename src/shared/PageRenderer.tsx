/**
 * PAGE RENDERER - Unified Rendering Component
 * 
 * This is the core component that renders a page from PageData.
 * Used by both:
 * - Frontend: For preview rendering
 * - Backend: For SSR build generation (via ReactDOMServer)
 * 
 * The same data produces the same output, ensuring pixel-perfect consistency.
 */

import React from 'react';
import type { PageData } from './types';
import { ComponentRegistry, DEFAULT_SECTION_ORDER } from './componentRegistry';
import { getColor, getText, getImageUrl, getButtonAction, getButtonHref, getBorderRadius, isSectionDeleted } from './helpers';
import { FooterSectionPure } from './sections/FooterSectionPure';

interface PageRendererProps {
  data: PageData;
  isEditing?: boolean;
}

/**
 * Renders the navbar (header) section
 */
function NavbarRenderer({ data }: { data: PageData }) {
  const navbarBg = getColor(data, 'pc-navbar-bg', '#1a3a52');
  const logoUrl = getImageUrl(data, 'pc-logo', '');
  const navCtaColor = getColor(data, 'pc-nav-cta-button', '#f97316');
  const navCtaRadius = getBorderRadius(data, 'pc-nav-cta-button', '4px');
  const navCtaAction = getButtonAction(data, 'pc-nav-cta-button');
  const navCtaHref = getButtonHref(navCtaAction, '593999999999');
  
  const navInicio = getText(data, 'pc-nav-inicio', 'Inicio');
  const navNosotros = getText(data, 'pc-nav-nosotros', 'Sobre Nosotros');
  const navServicios = getText(data, 'pc-nav-servicios', 'Servicios');
  const navContacto = getText(data, 'pc-nav-contacto', 'Contáctanos');
  const navCtaText = getText(data, 'pc-nav-cta-text', 'LLAMAR AHORA');

  return (
    <nav style={{ backgroundColor: navbarBg }} className="text-white py-3 px-4">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          {logoUrl && (
            <img src={logoUrl} alt="Logo" className="h-12 max-w-[200px] rounded object-contain" />
          )}
        </div>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center gap-6 text-sm">
          <a href="#inicio" className="hover:text-orange-400 transition-colors">{navInicio}</a>
          <a href="#sobre-nosotros" className="hover:text-orange-400 transition-colors">{navNosotros}</a>
          <a href="#servicios" className="hover:text-orange-400 transition-colors">{navServicios}</a>
          <a href="#contacto" className="hover:text-orange-400 transition-colors">{navContacto}</a>
        </div>

        {/* CTA Button */}
        <div className="flex items-center gap-3">
          <a 
            href={navCtaHref}
            style={{ backgroundColor: navCtaColor, borderRadius: navCtaRadius }}
            className="px-5 py-2 text-white text-sm font-semibold transition-colors flex items-center gap-2 hover:opacity-90"
          >
            📞 {navCtaText}
          </a>
        </div>
      </div>
    </nav>
  );
}

/**
 * Main Page Renderer
 * 
 * Takes PageData and renders the complete page using the component registry.
 */
export function PageRenderer({ data, isEditing = false }: PageRendererProps) {
  // Get section order (use saved order or default)
  const sectionOrder = data.sectionOrder.length > 0 
    ? data.sectionOrder 
    : DEFAULT_SECTION_ORDER;

  // Filter out deleted sections and skip non-existent components
  const visibleSections = sectionOrder.filter(sectionId => {
    // Skip deleted sections
    if (isSectionDeleted(data, sectionId)) return false;
    // Skip sections without components (like 'widgets', 'custom')
    if (!ComponentRegistry[sectionId]) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar - Always rendered at top */}
      <NavbarRenderer data={data} />

      {/* Dynamic Sections based on order */}
      {visibleSections.map(sectionId => {
        const SectionComponent = ComponentRegistry[sectionId];
        if (!SectionComponent) return null;

        return (
          <SectionComponent 
            key={sectionId} 
            data={data}
          />
        );
      })}

      {/* Footer - Always rendered at bottom */}
      <FooterSectionPure data={data} />

      {/* Floating WhatsApp Button */}
      <WhatsAppFAB data={data} />
    </div>
  );
}

/**
 * Floating WhatsApp Button
 */
function WhatsAppFAB({ data }: { data: PageData }) {
  const fabAction = getButtonAction(data, 'whatsapp-fab-button');
  const whatsappNumber = fabAction?.whatsappNumber || '593999999999';
  const whatsappMessage = fabAction?.whatsappMessage || 'Hola, me interesa obtener información sobre sus servicios contables.';
  const fabHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <a
      href={fabHref}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl hover:bg-[#128C7E] transition-all flex items-center justify-center z-50"
      aria-label="Contactar por WhatsApp"
    >
      <svg width="36" height="36" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 0C7.164 0 0 7.164 0 16C0 18.777 0.722 21.389 1.974 23.661L0.207 30.621C0.093 31.077 0.461 31.507 0.929 31.449L8.165 30.347C10.333 31.394 12.794 32 15.391 32H16C24.836 32 32 24.836 32 16C32 7.164 24.836 0 16 0Z" fill="white"/>
      </svg>
    </a>
  );
}

export default PageRenderer;
