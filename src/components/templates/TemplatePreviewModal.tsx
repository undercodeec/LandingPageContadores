import { X, Edit, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useChatWidget } from '../../contexts/ChatWidgetContext';
import { useEffect } from 'react';
import { PremiumTemplate } from './PremiumTemplate';
import { CustomTemplate } from './CustomTemplate';
import { AuditTemplate } from './AuditTemplate';
import { ProfessionalClassicTemplate } from './ProfessionalClassicTemplate';
import ModernMinimalistPreview from './ModernMinimalistPreview';
import CorporateElitePreview from './CorporateElitePreview';
import TrustBuilderPreview from './TrustBuilderPreview';
import { ExecutiveProPreview } from './ExecutiveProPreview';

interface TemplatePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  templateName: string;
  templateType: 'premium' | 'custom' | 'audit' | 'professional-classic' | 'modern-minimalist' | 'corporate-elite' | 'executive-pro';
}

export function TemplatePreviewModal({ 
  isOpen, 
  onClose, 
  templateName,
  templateType 
}: TemplatePreviewModalProps) {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { hideChatWidget, showChatWidget } = useChatWidget();

  // Ocultar ChatWidget cuando el modal se abre
  useEffect(() => {
    if (isOpen) {
      hideChatWidget();
    } else {
      showChatWidget();
    }
    
    // Cleanup: mostrar el ChatWidget cuando el componente se desmonte
    return () => {
      showChatWidget();
    };
  }, [isOpen, hideChatWidget, showChatWidget]);

  if (!isOpen) return null;

  const handleUseTemplate = () => {
    if (!isAuthenticated) {
      // Guardar la plantilla seleccionada para usarla después del registro
      localStorage.setItem('pendingTemplate', JSON.stringify({
        selectedTemplate: templateType,
        templateName: templateName
      }));
      
      // Redirigir a registro
      navigate('/register');
    } else {
      // Si está logueado, ir directamente al editor
      navigate('/dashboard/sites/new', { 
        state: { 
          selectedTemplate: templateType,
          templateName: templateName 
        } 
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[95vw] max-h-[95vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-600 to-cyan-600 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">Vista Previa: {templateName}</h2>
            <p className="text-sm text-teal-100">
              Plantilla {
                templateType === 'premium' ? 'Premium' : 
                templateType === 'custom' ? 'Personalizada' : 
                templateType === 'audit' ? 'Auditoría' : 
                templateType === 'professional-classic' ? 'Profesional Clásica' :
                templateType === 'modern-minimalist' ? 'Modern Minimalist' :
                templateType === 'corporate-elite' ? 'Corporate Elite' :
                templateType === 'executive-pro' ? 'Executive Pro' :
                'Desconocida'
              }
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleUseTemplate}
              className="px-4 py-2 bg-white text-teal-600 rounded-lg font-semibold hover:bg-teal-50 transition-all flex items-center gap-2"
            >
              {isAuthenticated ? (
                <>
                  <Edit size={18} />
                  Usar Plantilla
                </>
              ) : (
                <>
                  <UserPlus size={18} />
                  Registrarse para Usar
                </>
              )}
            </button>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-all text-white"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Preview Area - Scrollable */}
        <div className="flex-1 overflow-auto bg-gray-100">
          {/* Info banner for non-authenticated users */}
          {!isAuthenticated && (
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 text-center">
              <p className="text-sm font-medium">
                💡 ¡Regístrate gratis para usar esta plantilla y crear tu sitio web en minutos!
              </p>
            </div>
          )}
          
          <div className="min-h-full">
            {/* Render the template based on type */}
            {templateType === 'premium' && <PremiumTemplate />}
            {templateType === 'custom' && <CustomTemplate />}
            {templateType === 'audit' && <TrustBuilderPreview />}
            {templateType === 'professional-classic' && <ProfessionalClassicTemplate />}
            {templateType === 'modern-minimalist' && <ModernMinimalistPreview />}
            {templateType === 'corporate-elite' && <CorporateElitePreview />}
            {templateType === 'executive-pro' && <ExecutiveProPreview />}
          </div>
        </div>
      </div>
    </div>
  );
}