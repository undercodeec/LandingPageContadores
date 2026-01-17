/**
 * ABOUT SECTION - Pure Display Component
 */

import React from 'react';
import type { PageData } from '../../types';
import { getText, getImageUrl, getLayoutSwap, escapeHtml } from '../../helpers';

interface AboutSectionPureProps {
  data: PageData;
}

export function AboutSectionPure({ data }: AboutSectionPureProps) {
  const aboutTitle = getText(data, 'pc-about-title', 'Goldline & Company CPA PC está licenciada en Ecuador y se especializa en Contabilidad.');
  const aboutDesc1 = getText(data, 'pc-about-description-1', 'Hemos sido su socio contable experimentado y confiable por más de 15 años, ofreciendo un amplio abanico de servicios para dueños de negocios, ejecutivos e individuos independientes.');
  const aboutDesc2 = getText(data, 'pc-about-description-2', 'Nuestra misión es ayudar a nuestros clientes a mantener registros financieros y cumplir con sus obligaciones tributarias de manera eficiente y efectiva.');
  
  const aboutImageUrl = getImageUrl(data, 'pc-about-image', 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800');
  const isSwapped = getLayoutSwap(data, 'about-section');

  return (
    <section id="sobre-nosotros" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image - order changes based on swap */}
          <div className={isSwapped ? 'order-2 lg:order-2' : 'order-2 lg:order-1'}>
            <img 
              src={aboutImageUrl} 
              alt="Profesionales de negocios" 
              className="w-full h-[400px] object-cover rounded-lg shadow-xl"
            />
          </div>

          {/* Content */}
          <div className={isSwapped ? 'order-1 lg:order-1' : 'order-1 lg:order-2'}>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              {aboutTitle}
            </h2>
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              {aboutDesc1}
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              {aboutDesc2}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSectionPure;
