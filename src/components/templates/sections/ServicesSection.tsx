import { Users, Building2, Calculator, BarChart3, ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { EditableText } from '../../editor/EditableText';
import { DeletableSection } from '../../editor/DeletableSection';
import { useTemplateEditor } from '../../../contexts/TemplateEditorContext';
import { AddServiceModal } from '../../editor/AddServiceModal';
import personaIcon from 'figma:asset/e3eb006a26139d3bfc7b4f75f5dd31b3597f611f.png';
import empresasIcon from 'figma:asset/8c5665948baaa16c94c0619965087d4a147f6f9e.png';
import auditoriaIcon from 'figma:asset/7b3c6b6368a9e1f5af91351f750d8eae15307583.png';
import legalesIcon from 'figma:asset/1752777d5b03629391190a6c6f02b14758212591.png';
import devolucionIcon from 'figma:asset/2ce2ad231a983ece19a304d93b85143c8e527534.png';
import superciasIcon from 'figma:asset/fd32fe883d9b4b6001011ddd08222ca219cd8fa0.png';

export function ServicesSection() {
  const [expandedService, setExpandedService] = useState<number | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const { editMode, changes, addCustomService, removeCustomService } = useTemplateEditor();

  const toggleService = (serviceId: number) => {
    setExpandedService(expandedService === serviceId ? null : serviceId);
  };

  const handleDeleteService = (serviceId: string) => {
    if (confirm('¿Estás seguro de eliminar este servicio?')) {
      removeCustomService(serviceId);
    }
  };

  return (
    <DeletableSection sectionId="services-section" sectionName="Servicios">
      <section id="servicios" className="py-16 bg-gradient-to-br from-slate-100 to-blue-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Persona */}
            <div className="bg-gradient-to-br from-[#1a2c5b] to-[#2d4a8c] rounded-2xl shadow-xl p-8 text-white transform hover:scale-105 transition-all duration-300">
              <div className="flex flex-col items-center mb-6">
                <div className="w-20 h-20 bg-blue-400 rounded-full flex items-center justify-center mb-4">
                  <img 
                    src={personaIcon} 
                    alt="Persona" 
                    className="w-12 h-12 object-contain" 
                  />
                </div>
                <EditableText
                  id="service-persona-title"
                  defaultContent="Persona"
                  className="text-2xl font-bold text-center"
                  tag="h3"
                />
              </div>
              <EditableText
                id="service-persona-desc"
                defaultContent="Servicios contables y tributarios personalizados."
                className="text-blue-100 text-center mb-4"
                tag="p"
              />
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-persona-item-1"
                    defaultContent="Declaraciones mensuales"
                    className="text-white"
                    tag="span"
                  />
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-persona-item-2"
                    defaultContent="Contabilidad laboral"
                    className="text-white"
                    tag="span"
                  />
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-persona-item-3"
                    defaultContent="Declaraciones por tercera edad o discapacidad"
                    className="text-white"
                    tag="span"
                  />
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-persona-item-4"
                    defaultContent="Devolución de impuestos"
                    className="text-white"
                    tag="span"
                  />
                </li>
              </ul>
            </div>

            {/* Empresas */}
            <div className="bg-gradient-to-br from-[#1a2c5b] to-[#2d4a8c] rounded-2xl shadow-xl p-8 text-white transform hover:scale-105 transition-all duration-300">
              <div className="flex flex-col items-center mb-6">
                <div className="w-20 h-20 bg-blue-400 rounded-full flex items-center justify-center mb-4">
                  <img 
                    src={empresasIcon} 
                    alt="Empresas" 
                    className="w-12 h-12 object-contain" 
                  />
                </div>
                <EditableText
                  id="service-empresas-title"
                  defaultContent="Empresas"
                  className="text-2xl font-bold text-center"
                  tag="h3"
                />
              </div>
              <EditableText
                id="service-empresas-desc"
                defaultContent="Optimiza tus impuestos y mantén tu contabilidad personal al día. Servicios:"
                className="text-blue-100 text-center mb-4"
                tag="p"
              />
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-empresas-item-1"
                    defaultContent="Declaraciones de impuestos"
                    className="text-white"
                    tag="span"
                  />
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-empresas-item-2"
                    defaultContent="Declaraciones por tercera edad o discapacidad"
                    className="text-white"
                    tag="span"
                  />
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-empresas-item-3"
                    defaultContent="Contabilidad laboral individual"
                    className="text-white"
                    tag="span"
                  />
                </li>
              </ul>
            </div>

            {/* Auditoría Externa */}
            <div className="bg-gradient-to-br from-[#1a2c5b] to-[#2d4a8c] rounded-2xl shadow-xl p-8 text-white transform hover:scale-105 transition-all duration-300">
              <div className="flex flex-col items-center mb-6">
                <div className="w-20 h-20 bg-blue-400 rounded-full flex items-center justify-center mb-4">
                  <img 
                    src={auditoriaIcon} 
                    alt="Auditoría Externa" 
                    className="w-12 h-12 object-contain" 
                  />
                </div>
                <EditableText
                  id="service-auditoria-title"
                  defaultContent="Auditoría Externa"
                  className="text-2xl font-bold text-center"
                  tag="h3"
                />
              </div>
              <EditableText
                id="service-auditoria-desc"
                defaultContent="Cumple con la Superintendencia de Compañías sin complicaciones."
                className="text-blue-100 text-center mb-4"
                tag="p"
              />
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-auditoria-item-1"
                    defaultContent="Auditoría externa e interna"
                    className="text-white"
                    tag="span"
                  />
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-auditoria-item-2"
                    defaultContent="Auditoría de inventarios"
                    className="text-white"
                    tag="span"
                  />
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-auditoria-item-3"
                    defaultContent="Informes de cumplimiento"
                    className="text-white"
                    tag="span"
                  />
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-auditoria-item-4"
                    defaultContent="Certificaciones contables"
                    className="text-white"
                    tag="span"
                  />
                </li>
              </ul>
            </div>

            {/* Legales */}
            <div className="bg-gradient-to-br from-[#1a2c5b] to-[#2d4a8c] rounded-2xl shadow-xl p-8 text-white transform hover:scale-105 transition-all duration-300">
              <div className="flex flex-col items-center mb-6">
                <div className="w-20 h-20 bg-blue-400 rounded-full flex items-center justify-center mb-4">
                  <img 
                    src={legalesIcon} 
                    alt="Legales" 
                    className="w-12 h-12 object-contain" 
                  />
                </div>
                <EditableText
                  id="service-legales-title"
                  defaultContent="Legales"
                  className="text-2xl font-bold text-center"
                  tag="h3"
                />
              </div>
              <EditableText
                id="service-legales-desc"
                defaultContent="Trámites legales contables sin enredos."
                className="text-blue-100 text-center mb-4"
                tag="p"
              />
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-legales-item-1"
                    defaultContent="Constitución de empresas"
                    className="text-white"
                    tag="span"
                  />
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-legales-item-2"
                    defaultContent="Reformas societarias"
                    className="text-white"
                    tag="span"
                  />
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-legales-item-3"
                    defaultContent="Disolución y cierre de RUC"
                    className="text-white"
                    tag="span"
                  />
                </li>
              </ul>
            </div>

            {/* Devolución de Impuestos */}
            <div className="bg-gradient-to-br from-[#1a2c5b] to-[#2d4a8c] rounded-2xl shadow-xl p-8 text-white transform hover:scale-105 transition-all duration-300">
              <div className="flex flex-col items-center mb-6">
                <div className="w-20 h-20 bg-blue-400 rounded-full flex items-center justify-center mb-4">
                  <img 
                    src={devolucionIcon} 
                    alt="Devolución de Impuestos" 
                    className="w-12 h-12 object-contain" 
                  />
                </div>
                <EditableText
                  id="service-devolucion-title"
                  defaultContent="Devolución de Impuestos"
                  className="text-2xl font-bold text-center"
                  tag="h3"
                />
              </div>
              <EditableText
                id="service-devolucion-desc"
                defaultContent="Recupera lo que el SRI te debe."
                className="text-blue-100 text-center mb-4"
                tag="p"
              />
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-devolucion-item-1"
                    defaultContent="Devolución por impuesto a la renta"
                    className="text-white"
                    tag="span"
                  />
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-devolucion-item-2"
                    defaultContent="Devolución por IVA"
                    className="text-white"
                    tag="span"
                  />
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-devolucion-item-3"
                    defaultContent="Gestión de devoluciones por tercera edad o discapacidad"
                    className="text-white"
                    tag="span"
                  />
                </li>
              </ul>
            </div>

            {/* Supercias */}
            <div className="bg-gradient-to-br from-[#1a2c5b] to-[#2d4a8c] rounded-2xl shadow-xl p-8 text-white transform hover:scale-105 transition-all duration-300">
              <div className="flex flex-col items-center mb-6">
                <div className="w-20 h-20 bg-blue-400 rounded-full flex items-center justify-center mb-4">
                  <img 
                    src={superciasIcon} 
                    alt="Supercias" 
                    className="w-12 h-12 object-contain" 
                  />
                </div>
                <EditableText
                  id="service-supercias-title"
                  defaultContent="Supercias"
                  className="text-2xl font-bold text-center"
                  tag="h3"
                />
              </div>
              <EditableText
                id="service-supercias-desc"
                defaultContent="Evita multas con tus obligaciones ante la Superintendencia."
                className="text-blue-100 text-center mb-4"
                tag="p"
              />
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-supercias-item-1"
                    defaultContent="Presentación de estados financieros"
                    className="text-white"
                    tag="span"
                  />
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-supercias-item-2"
                    defaultContent="Balances iniciales"
                    className="text-white"
                    tag="span"
                  />
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-300 mt-1">•</span>
                  <EditableText
                    id="service-supercias-item-3"
                    defaultContent="Revisión de cumplimiento"
                    className="text-white"
                    tag="span"
                  />
                </li>
              </ul>
            </div>

            {/* Servicios Personalizados (Custom Services) */}
            {changes.customServices.map((service) => (
              <div 
                key={service.id}
                className="bg-gradient-to-br from-[#1a2c5b] to-[#2d4a8c] rounded-2xl shadow-xl p-8 text-white transform hover:scale-105 transition-all duration-300 relative"
              >
                {/* Botón de eliminar - solo en modo edición */}
                {editMode && (
                  <button
                    onClick={() => handleDeleteService(service.id)}
                    className="absolute top-4 right-4 p-2 bg-red-500 hover:bg-red-600 rounded-full transition-colors z-10"
                    title="Eliminar servicio"
                  >
                    <Trash2 size={16} />
                  </button>
                )}

                <div className="flex flex-col items-center mb-6">
                  {service.imageUrl ? (
                    <div className="w-20 h-20 bg-blue-400 rounded-full flex items-center justify-center mb-4">
                      <img 
                        src={service.imageUrl} 
                        alt={service.name} 
                        className="w-12 h-12 object-contain" 
                        onError={(e) => {
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=200';
                        }}
                      />
                    </div>
                  ) : (
                    <div className="w-20 h-20 bg-blue-400 rounded-full flex items-center justify-center mb-4">
                      <span className="text-3xl">📋</span>
                    </div>
                  )}
                  <h3 className="text-2xl font-bold text-center">
                    {service.name}
                  </h3>
                </div>
                <p className="text-blue-100 text-center mb-4">
                  {service.description}
                </p>
                {service.items.length > 0 && (
                  <ul className="space-y-2 text-sm">
                    {service.items.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-blue-300 mt-1">•</span>
                        <span className="text-white">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {/* Botón para agregar más servicios - solo en modo edición */}
            {editMode && (
              <div 
                onClick={() => setShowAddModal(true)}
                className="bg-gradient-to-br from-[#218089] to-[#134252] rounded-2xl shadow-xl p-8 text-white flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-all duration-300 border-4 border-dashed border-white/30 min-h-[300px]"
              >
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4">
                  <Plus size={40} />
                </div>
                <h3 className="text-2xl font-bold text-center">
                  Agregar Servicio
                </h3>
                <p className="text-blue-100 text-center mt-2">
                  Haz clic para agregar un nuevo servicio
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Modal para agregar servicio */}
      <AddServiceModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSave={addCustomService}
      />
    </DeletableSection>
  );
}