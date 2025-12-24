import { Home, Calculator, FileText, BarChart3, Send, Phone } from 'lucide-react';
import { EditableText } from '../../editor/EditableText';
import { EditableColor } from '../../editor/EditableColor';
import { DeletableSection } from '../../editor/DeletableSection';

export function QuickLinksSection() {
  const quickLinks = [
    { icon: Home, labelId: 'quicklink-about', label: 'Nosotros', color: 'bg-blue-500', href: '#sobre-nosotros' },
    { icon: Calculator, labelId: 'quicklink-services', label: 'Servicios', color: 'bg-blue-600', href: '#servicios' },
    { icon: FileText, labelId: 'quicklink-tax-guides', label: 'Guías Tributarias', color: 'bg-blue-500', href: '#guias' },
    { icon: BarChart3, labelId: 'quicklink-resources', label: 'Recursos Contables', color: 'bg-blue-600', href: '#recursos' },
    { icon: Send, labelId: 'quicklink-consulting', label: 'Consultoría', color: 'bg-blue-500', href: '#consultoria' },
    { icon: Phone, labelId: 'quicklink-contact', label: 'Contacto', color: 'bg-blue-600', href: '#contacto' },
  ];

  return (
    <DeletableSection sectionId="quick-links-section" sectionName="Enlaces Rápidos">
      <EditableColor id="quicklinks-bg" defaultColor="#1a3a52" type="background">
        <section className="py-4">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {quickLinks.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  className="flex items-center gap-3 text-white hover:text-orange-400 transition-colors"
                >
                  <div className={`w-10 h-10 ${item.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                    <item.icon size={20} className="text-white" />
                  </div>
                  <EditableText
                    id={item.labelId}
                    defaultContent={item.label}
                    tag="span"
                    className="text-sm"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>
      </EditableColor>
    </DeletableSection>
  );
}