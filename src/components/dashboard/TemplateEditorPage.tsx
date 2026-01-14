import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { TemplateEditorWrapper } from '../editor/TemplateEditorWrapper';
import { ProfessionalClassicTemplateEditableV2 } from '../templates/ProfessionalClassicTemplateEditableV2';
import { ModernMinimalistEditable } from '../templates/ModernMinimalistEditable';
import { CorporateEliteEditable } from '../templates/CorporateEliteEditable';
import { TrustBuilderEditable } from '../templates/TrustBuilderEditable';
import { ExecutiveProEditable } from '../templates/ExecutiveProEditable';

export function TemplateEditorPage() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Obtener tipo de plantilla desde location state
  const templateType = location.state?.templateType || 'professional-classic';
  const templateName = location.state?.templateName || 'Professional Classic';

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Back Button (fuera del editor) */}
      <div className="fixed top-20 left-4 z-[60]">
        <button
          onClick={handleBack}
          className="px-4 py-2 bg-white hover:bg-gray-100 rounded-lg shadow-lg flex items-center gap-2 border border-gray-200 transition-all"
        >
          <ArrowLeft size={18} />
          <span className="font-medium">Volver</span>
        </button>
      </div>

      {/* Template Editor */}
      <TemplateEditorWrapper templateType={templateType} templateName={templateName}>
        {/* Renderizar la plantilla editable según el tipo */}
        {templateType === 'professional-classic' && <ProfessionalClassicTemplateEditableV2 />}
        {templateType === 'modern-minimalist' && <ModernMinimalistEditable />}
        {templateType === 'corporate-elite' && <CorporateEliteEditable />}
        {templateType === 'audit' && <TrustBuilderEditable />}
        {templateType === 'executive-pro' && <ExecutiveProEditable />}
        {/* Aquí se pueden agregar más plantillas editables en el futuro */}
      </TemplateEditorWrapper>
    </div>
  );
}