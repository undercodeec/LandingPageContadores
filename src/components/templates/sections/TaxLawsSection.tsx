import { EditableText } from '../../editor/EditableText';
import { EditableImageWithControls } from '../../editor/EditableImageWithControls';
import { DeletableSection } from '../../editor/DeletableSection';

export function TaxLawsSection() {
  return (
    <DeletableSection sectionId="tax-laws-section" sectionName="Leyes Tributarias">
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <EditableText
                id="tax-section-title"
                defaultContent="Las leyes tributarias de hoy son complicadas."
                className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6"
                tag="h2"
              />
              <EditableText
                id="tax-section-description"
                defaultContent="Presentar una declaración de impuestos puede parecer complicado. Si usted también se siente abrumado, desconcertado y confundido por todo lo que necesita hacer, entonces puede usar un programa de software como QuickBooks para ayudar con la contabilidad de su pequeña empresa."
                className="text-lg text-gray-600 leading-relaxed"
                tag="p"
              />
            </div>

            {/* Image */}
            <div>
              <EditableImageWithControls
                id="tax-section-image"
                defaultUrl="https://images.unsplash.com/photo-1762427907123-c7ab022a5de7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwY2FsY3VsYXRvciUyMGRvY3VtZW50c3xlbnwxfHx8fDE3NjU4NjQwOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Documentos contables"
                className="w-full h-[400px] object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>
    </DeletableSection>
  );
}