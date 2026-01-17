/**
 * HERO SECTION - Pure Display Component
 * 
 * This is a pure display component that renders the Hero section.
 * It can be used in both the frontend (preview) and backend (SSR build).
 * 
 * In editor mode, this is wrapped by the editable version.
 * In build mode, this is rendered directly with data from PageData.
 */

import React from 'react';
import type { PageData } from '../../types';
import { getText, getImageUrl, getColor, getButtonAction, getButtonHref, getBorderRadius, escapeHtml } from '../../helpers';

interface HeroSectionPureProps {
  data: PageData;
}

export function HeroSectionPure({ data }: HeroSectionPureProps) {
  // Get content with fallbacks
  const heroTitle = getText(data, 'pc-hero-title', 'No tiene que enfrentar sus impuestos solo.');
  const heroSubtitle = getText(data, 'pc-hero-subtitle', 'Ese es nuestro trabajo.');
  const heroButtonText = getText(data, 'pc-hero-button', 'AGENDAR UNA CONSULTA');
  const heroContactText = getText(data, 'pc-hero-contact-text', '¿Tiene preguntas? Llámenos al (212) 714-0655');
  const heroHelpText = getText(data, 'pc-hero-help-text', 'Estamos aquí para ayudarle. Le guiaremos en el camino.');
  
  // Get image
  const heroBackgroundUrl = getImageUrl(data, 'pc-hero-background', 'https://www.wya.cl/wp-content/uploads/2024/08/iStock-950986656-1030x687.jpg');
  
  // Get button config
  const buttonAction = getButtonAction(data, 'pc-hero-cta-button');
  const buttonColor = getColor(data, 'pc-hero-cta-button', '#f97316');
  const buttonRadius = getBorderRadius(data, 'pc-hero-cta-button', '4px');
  const buttonHref = getButtonHref(buttonAction, '593999999999');

  return (
    <section id="inicio" className="relative h-[600px] lg:h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroBackgroundUrl} 
          alt="Hero background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1a3a52]/70 pointer-events-none"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
        <h1 className="text-4xl md:text-5xl lg:text-6xl mb-4 leading-tight">
          {heroTitle}
        </h1>
        <span className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight block">
          {heroSubtitle}
        </span>
        
        <a 
          href={buttonHref}
          target={buttonAction?.type === 'whatsapp' || buttonAction?.type === 'redirect' ? '_blank' : undefined}
          rel={buttonAction?.type === 'whatsapp' || buttonAction?.type === 'redirect' ? 'noopener noreferrer' : undefined}
          style={{ 
            backgroundColor: buttonColor,
            borderRadius: buttonRadius
          }}
          className="mt-8 px-10 py-4 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all inline-block"
        >
          {heroButtonText}
        </a>

        <div className="mt-6">
          <p className="text-lg text-gray-200">
            {heroContactText}
          </p>
          <span className="text-sm text-gray-200 mt-2 block">
            {heroHelpText}
          </span>
        </div>
      </div>
    </section>
  );
}

export default HeroSectionPure;
