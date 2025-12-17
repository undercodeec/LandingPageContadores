import { MapPin, Phone, Mail } from 'lucide-react';
import { EditableText } from '../../editor/EditableText';
import { EditableMap } from '../../editor/EditableMap';
import { DeletableSection } from '../../editor/DeletableSection';

export function ContactSection() {
  return (
    <DeletableSection sectionId="contact-section" sectionName="Contacto">
      <section id="contacto" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <EditableText
              id="contact-title"
              defaultContent="Contáctanos"
              className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
              tag="h2"
            />
            <EditableText
              id="contact-subtitle"
              defaultContent="Estamos aquí para ayudarle con todas sus necesidades contables y tributarias. No dude en ponerse en contacto con nosotros."
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              tag="p"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-md p-8">
                <EditableText
                  id="contact-info-title"
                  defaultContent="Información de Contacto"
                  tag="h3"
                  className="text-gray-900 mb-6"
                />
                
                {/* Address */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <EditableText
                      id="contact-address-label"
                      defaultContent="Dirección"
                      tag="h4"
                      className="text-gray-900 mb-1"
                    />
                    <EditableText
                      id="contact-address"
                      defaultContent="Av. Principal 123, Edificio Corporativo, Piso 5, Oficina 501, Quito, Ecuador"
                      className="text-gray-600"
                      tag="p"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <EditableText
                      id="contact-phone-label"
                      defaultContent="Teléfono"
                      tag="h4"
                      className="text-gray-900 mb-1"
                    />
                    <EditableText
                      id="contact-phone"
                      defaultContent="+593 99 999 9999"
                      className="text-gray-600"
                      tag="p"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <EditableText
                      id="contact-email-label"
                      defaultContent="Email"
                      tag="h4"
                      className="text-gray-900 mb-1"
                    />
                    <EditableText
                      id="contact-email"
                      defaultContent="info@goldlinecpa.com"
                      className="text-gray-600"
                      tag="p"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden h-[600px]">
              <EditableMap
                id="contact-map"
                defaultUrl="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7989374857595!2d-78.48788042404668!3d-0.18011799980567447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a103cdfffff%3A0x6b9f0c6c1e2e8c5d!2sQuito%2C%20Ecuador!5e0!3m2!1ses!2sec!4v1703091234567!5m2!1ses!2sec"
                className="w-full h-full"
                title="Ubicación de Goldline & Company"
              />
            </div>
          </div>
        </div>
      </section>
    </DeletableSection>
  );
}