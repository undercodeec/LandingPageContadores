import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { TemplateEditorProvider } from '../contexts/TemplateEditorContext';
import { ModernMinimalistEditable } from '../components/templates/ModernMinimalistEditable';
import { ProfessionalClassicTemplateEditableV2 } from '../components/templates/ProfessionalClassicTemplateEditableV2';
import { CorporateEliteEditable } from '../components/templates/CorporateEliteEditable';
import { TrustBuilderEditable } from '../components/templates/TrustBuilderEditable';
import { ExecutiveProEditable } from '../components/templates/ExecutiveProEditable';
import { ArrowLeft, Globe, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

/**
 * Página de Preview - Vista completa de la plantilla editada
 * El usuario puede ver su plantilla en pantalla completa sin el toolbar del editor
 */
export function PreviewTemplate() {
  const navigate = useNavigate();
  const [changes, setChanges] = useState<any>(null);
  const [templateType, setTemplateType] = useState<string>('');
  const [templateName, setTemplateName] = useState<string>('');

  useEffect(() => {
    // Leer cambios Y tipo de plantilla desde sessionStorage
    const savedChanges = sessionStorage.getItem('templateChanges');
    const savedTemplateType = sessionStorage.getItem('previewTemplateType');
    const savedTemplateName = sessionStorage.getItem('previewTemplateName');
    
    if (savedChanges && savedTemplateType && savedTemplateName) {
      setChanges(JSON.parse(savedChanges));
      setTemplateType(savedTemplateType);
      setTemplateName(savedTemplateName);
    } else {
      // Si no hay cambios o información de plantilla, redirigir al dashboard
      navigate('/dashboard/templates');
    }
  }, [navigate]);

  if (!changes || !templateType) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#218089] mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando vista previa...</p>
        </div>
      </div>
    );
  }

  // Calcular total de cambios aplicados
  const totalChanges = 
    Object.keys(changes.texts || {}).length +
    Object.keys(changes.images || {}).length +
    Object.keys(changes.imageSizes || {}).length +
    Object.keys(changes.colors || {}).length +
    Object.keys(changes.textStyles || {}).length +
    Object.keys(changes.buttonActions || {}).length +
    (changes.widgets || []).length +
    (changes.sections || []).length +
    (changes.customServices || []).length +
    Object.keys(changes.serviceImages || {}).length +
    Object.keys(changes.serviceImageSizes || {}).length +
    ((changes.sectionOrder || []).length > 0 ? 1 : 0);

  const handlePublish = () => {
    // Navegar a la página de configuración de publicación
    navigate('/publish-config');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header fijo con botones de acción */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 bg-white shadow-lg z-50 border-b border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Izquierda - Volver al editor */}
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-all"
            >
              <ArrowLeft size={20} />
              <span className="font-semibold">Volver al Editor</span>
            </button>

            {/* Centro - Info de cambios */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-lg border border-green-200">
                <CheckCircle2 size={18} />
                <span className="text-sm font-semibold">
                  {totalChanges} cambios aplicados
                </span>
              </div>
              <div className="text-sm text-gray-500">
                Vista previa: {templateName}
              </div>
            </div>

            {/* Derecha - Botón Publicar */}
            <button
              onClick={handlePublish}
              className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-[#218089] to-[#134252] text-white rounded-lg font-semibold hover:shadow-xl transition-all hover:scale-105"
            >
              <Globe size={20} />
              Publicar Sitio
            </button>
          </div>
        </div>
      </motion.div>

      {/* Contenido - Plantilla en vista completa */}
      <div className="pt-20">
        {/* Banner informativo */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-sm">
              📱 Esta es la vista previa de tu sitio web. Puedes navegar libremente para revisar todos los cambios antes de publicar.
            </p>
          </div>
        </div>

        {/* Plantilla editable envuelta en Provider (modo preview - sin toolbar) */}
        <TemplateEditorProvider>
          {templateType === 'professional-classic' && <ProfessionalClassicTemplateEditableV2 />}
          {templateType === 'modern-minimalist' && <ModernMinimalistEditable />}
          {templateType === 'corporate-elite' && <CorporateEliteEditable />}
          {templateType === 'audit' && <TrustBuilderEditable />}
          {templateType === 'executive-pro' && <ExecutiveProEditable />}
          {/* Aquí se pueden agregar más plantillas editables en el futuro */}
        </TemplateEditorProvider>
      </div>

      {/* Footer fijo con call to action */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-0 left-0 right-0 bg-white shadow-2xl z-50 border-t border-gray-200"
      >
        
      </motion.div>
    </div>
  );
}