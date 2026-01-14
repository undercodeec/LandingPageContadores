import { Upload } from 'lucide-react';
import { EditableTextWithControls } from '../../editor/EditableTextWithControls';
import { EditableBackgroundImage } from '../../editor/EditableBackgroundImage';
import { EditableColor } from '../../editor/EditableColor';
import { EditableButtonWithControls } from '../../editor/EditableButtonWithControls';
import { EditableText } from '../../editor/EditableText';
import { DeletableSection } from '../../editor/DeletableSection';
import { useTemplateEditor } from '../../../contexts/TemplateEditorContext';

export function HeroSection() {
  const { editMode } = useTemplateEditor();

  return (
    <DeletableSection sectionId="pc-hero-section" sectionName="Hero Principal">
      <section id="inicio" className="relative h-[600px] lg:h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <EditableBackgroundImage
            id="pc-hero-background"
            defaultUrl="https://www.wya.cl/wp-content/uploads/2024/08/iStock-950986656-1030x687.jpg"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#1a3a52]/70 pointer-events-none"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <EditableTextWithControls
            id="pc-hero-title"
            defaultContent="No tiene que enfrentar sus impuestos solo."
            className="text-4xl md:text-5xl lg:text-6xl mb-4 leading-tight"
            tag="h1"
          />
          <EditableTextWithControls
            id="pc-hero-subtitle"
            defaultContent="Ese es nuestro trabajo."
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
            tag="span"
          />
          
          <EditableButtonWithControls
            id="pc-hero-cta-button"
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
              id="pc-hero-button"
              defaultContent="AGENDAR UNA CONSULTA"
              tag="span"
            />
          </EditableButtonWithControls>

          <div className="mt-6">
            <EditableTextWithControls
              id="pc-hero-contact-text"
              defaultContent="¿Tiene preguntas? Llámenos al (212) 714-0655"
              className="text-lg text-gray-200"
              tag="p"
            />
            <EditableTextWithControls
              id="pc-hero-help-text"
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