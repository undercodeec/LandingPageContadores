import { EditableTextWithControls } from '../../editor/EditableTextWithControls';
import { EditableImageWithControls } from '../../editor/EditableImageWithControls';
import { DeletableSection } from '../../editor/DeletableSection';

export function AboutSection() {
  return (
    <DeletableSection sectionId="about-section" sectionName="Sobre Nosotros">
      <section id="sobre-nosotros" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="order-2 lg:order-1">
              <EditableImageWithControls
                id="about-image"
                defaultUrl="https://images.unsplash.com/photo-1758518727077-ffb66ffccced?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBwcm9mZXNzaW9uYWxzJTIwb2ZmaWNlfGVufDF8fHx8MTc2NTkxMDI0OHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Profesionales de negocios"
                className="w-full h-[400px] object-cover rounded-lg shadow-xl"
              />
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <EditableTextWithControls
                id="about-title"
                defaultContent="Goldline & Company CPA PC está licenciada en Ecuador y se especializa en Contabilidad."
                className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6"
                tag="h2"
              />
              <EditableTextWithControls
                id="about-description-1"
                defaultContent="Hemos sido su socio contable experimentado y confiable por más de 15 años, ofreciendo un amplio abanico de servicios para dueños de negocios, ejecutivos e individuos independientes."
                className="text-lg text-gray-600 mb-4 leading-relaxed"
                tag="p"
              />
              <EditableTextWithControls
                id="about-description-2"
                defaultContent="Nuestra misión es ayudar a nuestros clientes a mantener registros financieros y cumplir con sus obligaciones tributarias de manera eficiente y efectiva."
                className="text-lg text-gray-600 leading-relaxed"
                tag="p"
              />
            </div>
          </div>
        </div>
      </section>
    </DeletableSection>
  );
}