/**
 * TAX LAWS SECTION - Pure Display Component
 */

import React from 'react';
import type { PageData } from '../../types';
import { getText, getImageUrl, getLayoutSwap, escapeHtml } from '../../helpers';

interface TaxLawsSectionPureProps {
  data: PageData;
}

export function TaxLawsSectionPure({ data }: TaxLawsSectionPureProps) {
  const taxSectionTitle = getText(data, 'pc-tax-section-title', 'Las leyes tributarias de hoy son complicadas.');
  const taxSectionDesc = getText(data, 'pc-tax-section-description', 'Presentar una declaración de impuestos puede parecer complicado. Si usted también se siente abrumado, desconcertado y confundido por todo lo que necesita hacer, entonces puede usar un programa de software como QuickBooks para ayudar con la contabilidad de su pequeña empresa.');
  
  const taxSectionImageUrl = getImageUrl(data, 'pc-tax-section-image', 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800');
  const isSwapped = getLayoutSwap(data, 'taxlaws-section');

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className={isSwapped ? 'order-2' : 'order-1'}>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              {taxSectionTitle}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              {taxSectionDesc}
            </p>
          </div>

          {/* Image */}
          <div className={isSwapped ? 'order-1' : 'order-2'}>
            <img 
              src={taxSectionImageUrl} 
              alt="Documentos contables" 
              className="w-full h-[400px] object-cover rounded-lg shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default TaxLawsSectionPure;
