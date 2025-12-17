import { Upload } from 'lucide-react';
import { EditableTextWithControls } from '../../editor/EditableTextWithControls';
import { EditableImageWithControls } from '../../editor/EditableImageWithControls';
import { EditableColor } from '../../editor/EditableColor';
import { EditableButtonWithControls } from '../../editor/EditableButtonWithControls';
import { EditableText } from '../../editor/EditableText';
import { DeletableSection } from '../../editor/DeletableSection';
import { useTemplateEditor } from '../../../contexts/TemplateEditorContext';

export function HeroSection() {
  const { editMode } = useTemplateEditor();

  return (
    <DeletableSection sectionId="hero-section" sectionName="Hero Principal">
      <section id="inicio" className="relative h-[600px] lg:h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <EditableImageWithControls
            id="hero-background"
            defaultUrl="https://images.unsplash.com/photo-1699441206677-40330fa8e393?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc2t5bGluZSUyMHN1bnNldCUyMGJ1c2luZXNzfGVufDF8fHx8MTc2NTkxMDI0N3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#1a3a52]/70 pointer-events-none"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <EditableTextWithControls
            id="hero-title"
            defaultContent="No tiene que enfrentar sus impuestos solo."
            className="text-4xl md:text-5xl lg:text-6xl mb-4 leading-tight"
            tag="h1"
          />
          <EditableTextWithControls
            id="hero-subtitle"
            defaultContent="Ese es nuestro trabajo."
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
            tag="span"
          />
          
          <EditableButtonWithControls
            id="hero-cta-button"
            defaultColor="#f97316"
            defaultBorderRadius="4px"
            defaultAction={{
              type: 'whatsapp',
              whatsappNumber: '593999999999',
              whatsappMessage: 'Hola, me gustaría agendar una consulta sobre sus servicios contables.'
            }}
            className="mt-8 px-10 py-4 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all"
            panelPosition="left"
          >
            <EditableText
              id="hero-button"
              defaultContent="AGENDAR UNA CONSULTA"
              tag="span"
            />
          </EditableButtonWithControls>

          <div className="mt-6">
            <EditableTextWithControls
              id="hero-contact-text"
              defaultContent="¿Tiene preguntas? Llámenos al (212) 714-0655"
              className="text-lg text-gray-200"
              tag="p"
            />
            <EditableTextWithControls
              id="hero-help-text"
              defaultContent="Estamos aquí para ayudarle. Le guiaremos en el camino."
              className="text-sm text-gray-200 mt-2"
              tag="span"
            />
            
            {/* Botón visible para cambiar imagen de fondo - solo en modo edición */}
            {editMode && (
              <div className="mt-6">
                <button
                  onClick={() => {
                    const img = document.querySelector('[alt="Hero background"]') as HTMLImageElement;
                    img?.click();
                  }}
                  className="px-6 py-3 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-2 border-white/50 rounded-lg flex items-center gap-2 mx-auto transition-all shadow-lg hover:shadow-xl"
                >
                  <Upload size={18} />
                  Cambiar Imagen de Fondo
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </DeletableSection>
  );
}