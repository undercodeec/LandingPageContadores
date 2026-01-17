/**
 * CONTACT SECTION - Pure Display Component
 */

import React from 'react';
import type { PageData } from '../../types';
import { getText, escapeHtml } from '../../helpers';

interface ContactSectionPureProps {
  data: PageData;
}

export function ContactSectionPure({ data }: ContactSectionPureProps) {
  const contactTitle = getText(data, 'pc-contact-title', 'Contáctanos');
  const contactSubtitle = getText(data, 'pc-contact-subtitle', 'Estamos aquí para ayudarle con todas sus necesidades contables y tributarias.');
  const contactAddress = getText(data, 'pc-contact-address', 'Av. Principal 123, Edificio Corporativo, Piso 5, Oficina 501, Quito, Ecuador');
  const contactPhone = getText(data, 'pc-contact-phone', '+593 99 999 9999');
  const contactEmail = getText(data, 'pc-contact-email', 'info@goldlinecpa.com');

  return (
    <section id="contacto" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            {contactTitle}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {contactSubtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Información de Contacto
              </h3>
              
              {/* Address */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white">📍</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Dirección</h4>
                  <p className="text-gray-600">{contactAddress}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white">📞</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Teléfono</h4>
                  <p className="text-gray-600">{contactPhone}</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white">✉️</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                  <p className="text-gray-600">{contactEmail}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7989374857595!2d-78.48788042404668!3d-0.18011799980567447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a103cdfffff%3A0x6b9f0c6c1e2e8c5d!2sQuito%2C%20Ecuador!5e0!3m2!1ses!2sec!4v1703091234567!5m2!1ses!2sec"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Goldline & Company"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSectionPure;
