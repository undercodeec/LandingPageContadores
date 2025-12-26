import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Globe, Mail, Check, Sparkles, Server, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { PublishWizardModal } from '../components/PublishWizardModal';
import { useAuth } from '../contexts/AuthContext';

/**
 * Página de Configuración de Publicación
 * Permite al usuario configurar:
 * - Dominio (personalizado o subdominio .landingpage.ec)
 * - Correos corporativos
 * - Metadata adicional
 */
export function PublishConfig() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [changes, setChanges] = useState<any>(null);

  useEffect(() => {
    // Leer cambios desde sessionStorage
    const savedChanges = sessionStorage.getItem('templateChanges');
    if (savedChanges) {
      setChanges(JSON.parse(savedChanges));
    } else {
      // Si no hay cambios, redirigir al editor
      navigate('/dashboard/templates');
    }
  }, [navigate]);

  // Estados del formulario
  const [domainType, setDomainType] = useState<'subdomain' | 'custom'>('subdomain');
  const [businessName, setBusinessName] = useState('');
  const [customDomain, setCustomDomain] = useState('');
  const [emails, setEmails] = useState<string[]>(['']);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState(false);
  
  // Estados para el Wizard Modal
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [userHasPlan, setUserHasPlan] = useState(false);

  // Simular verificación de plan activo (TODO BACKEND: obtener esto del usuario)
  useEffect(() => {
    // TODO BACKEND: Verificar si el usuario tiene un plan activo
    // const checkUserPlan = async () => {
    //   const response = await fetch('/api/user/subscription');
    //   const data = await response.json();
    //   setUserHasPlan(data.hasActivePlan);
    // };
    // checkUserPlan();
    
    // Por ahora, simular que NO tiene plan para mostrar el wizard
    setUserHasPlan(false);
  }, [user]);

  // Generar subdominio automático
  const generateSubdomain = () => {
    return businessName
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  };

  const finalDomain = domainType === 'subdomain' 
    ? `${generateSubdomain()}.landingpage.ec`
    : customDomain;

  // Agregar nuevo campo de email
  const addEmailField = () => {
    setEmails([...emails, '']);
  };

  // Actualizar email en índice específico
  const updateEmail = (index: number, value: string) => {
    const newEmails = [...emails];
    newEmails[index] = value;
    setEmails(newEmails);
  };

  // Remover email
  const removeEmail = (index: number) => {
    setEmails(emails.filter((_, i) => i !== index));
  };

  // Generar emails automáticamente basados en el dominio
  const generateEmailSuggestion = (index: number) => {
    const domain = domainType === 'subdomain' 
      ? `${generateSubdomain()}.landingpage.ec`
      : customDomain;
    
    const suggestions = ['info', 'contacto', 'ventas', 'soporte', 'admin'];
    return `${suggestions[index] || 'correo'}@${domain}`;
  };

  // Manejar publicación
  const handlePublish = async () => {
    // Verificar si el usuario tiene un plan activo
    if (!userHasPlan) {
      // Abrir el wizard modal si no tiene plan
      setIsWizardOpen(true);
      return;
    }

    // Si tiene plan, publicar directamente (comportamiento original)
    setIsPublishing(true);

    // TODO BACKEND: Llamada al API para publicar el sitio
    // POST /api/templates/publish
    // Body: {
    //   templateId: "plantilla_id",
    //   userId: "usuario_actual_id",
    //   changes: changes, // Todos los cambios aplicados
    //   publishConfig: {
    //     domainType: domainType,
    //     domain: finalDomain,
    //     customDomain: domainType === 'custom' ? customDomain : null,
    //     businessName: businessName,
    //     emails: emails.filter(e => e.trim() !== ''),
    //     timestamp: new Date().toISOString()
    //   }
    // }
    // Respuesta esperada: {
    //   success: true,
    //   siteUrl: "https://nombre.landingpage.ec",
    //   emailsCreated: ["info@nombre.landingpage.ec"],
    //   deploymentId: "deploy_123"
    // }

    console.log('🚀 PUBLICANDO SITIO - Datos para backend:', {
      changes,
      publishConfig: {
        domainType,
        domain: finalDomain,
        customDomain: domainType === 'custom' ? customDomain : null,
        businessName,
        emails: emails.filter(e => e.trim() !== ''),
        timestamp: new Date().toISOString()
      }
    });

    // Simular llamada al backend
    await new Promise(resolve => setTimeout(resolve, 3000));

    setIsPublishing(false);
    setPublishSuccess(true);

    // TODO BACKEND: Redirigir al sitio publicado o al dashboard
    setTimeout(() => {
      alert(`✅ ¡Sitio publicado exitosamente!\n\nURL: https://${finalDomain}\n\nPuedes acceder a tu sitio en el enlace proporcionado.`);
      // navigate('/dashboard'); // Descomentar cuando tengas dashboard
    }, 1500);
  };

  // Callback cuando se completa el pago en el wizard
  const handleWizardSuccess = () => {
    setUserHasPlan(true);
    setIsWizardOpen(false);
    setPublishSuccess(true);
    
    // Mostrar mensaje de éxito
    setTimeout(() => {
      alert(`✅ ¡Pago completado y sitio publicado!\n\nTu sitio está siendo configurado y estará listo en unos minutos.`);
    }, 500);
  };

  // Validar formulario
  const isFormValid = () => {
    if (!businessName.trim()) return false;
    if (domainType === 'custom' && !customDomain.trim()) return false;
    return true;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-white shadow-lg border-b border-gray-200"
      >
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-all"
            >
              <ArrowLeft size={20} />
              <span className="font-semibold">Volver a Vista Previa</span>
            </button>
            
            <div className="flex items-center gap-2 text-gray-600">
              <Server size={20} />
              <span className="font-semibold">Configuración de Publicación</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Contenido principal */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          {/* Header del formulario */}
          <div className="bg-gradient-to-r from-[#218089] to-[#134252] p-8 text-white">
            <div className="flex items-center gap-3 mb-3">
              <Globe className="size-10" />
              <h1 className="text-3xl font-bold">Publicar tu Sitio Web</h1>
            </div>
            <p className="text-blue-100">
              Configura tu dominio y correos corporativos para publicar tu sitio en internet
            </p>
          </div>

          {/* Formulario */}
          <div className="p-8 space-y-8">
            {/* Sección 1: Nombre del Negocio */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nombre de tu Negocio *
              </label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Ej: El Contador EC"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#218089] focus:border-transparent outline-none transition-all"
              />
              <p className="text-xs text-gray-500 mt-2">
                Este nombre se usará para generar tu dominio y correos
              </p>
            </div>

            {/* Sección 2: Tipo de Dominio */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Selecciona tu Dominio *
              </label>
              
              <div className="grid md:grid-cols-2 gap-4">
                {/* Opción Subdominio */}
                <button
                  onClick={() => setDomainType('subdomain')}
                  className={`p-6 border-2 rounded-xl transition-all text-left ${
                    domainType === 'subdomain'
                      ? 'border-[#218089] bg-blue-50 shadow-lg'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className={domainType === 'subdomain' ? 'text-[#218089]' : 'text-gray-400'} />
                      <h3 className="font-bold text-gray-800">Subdominio Gratis</h3>
                    </div>
                    {domainType === 'subdomain' && (
                      <Check className="text-[#218089]" size={24} />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Tu sitio estará disponible en:
                  </p>
                  <div className="bg-white px-3 py-2 rounded-lg border border-gray-200">
                    <code className="text-sm text-[#218089] font-mono">
                      {businessName ? `${generateSubdomain()}.landingpage.ec` : 'tunegocio.landingpage.ec'}
                    </code>
                  </div>
                </button>

                {/* Opción Dominio Personalizado */}
                <button
                  onClick={() => setDomainType('custom')}
                  className={`p-6 border-2 rounded-xl transition-all text-left ${
                    domainType === 'custom'
                      ? 'border-[#218089] bg-blue-50 shadow-lg'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Globe className={domainType === 'custom' ? 'text-[#218089]' : 'text-gray-400'} />
                      <h3 className="font-bold text-gray-800">Dominio Personalizado</h3>
                    </div>
                    {domainType === 'custom' && (
                      <Check className="text-[#218089]" size={24} />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Usa tu propio dominio:
                  </p>
                  <input
                    type="text"
                    value={customDomain}
                    onChange={(e) => setCustomDomain(e.target.value)}
                    placeholder="tudominio.com"
                    disabled={domainType !== 'custom'}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm disabled:bg-gray-50"
                    onClick={(e) => e.stopPropagation()}
                  />
                </button>
              </div>

              {/* Vista previa del dominio final */}
              {businessName && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200"
                >
                  <div className="flex items-center gap-2 text-sm text-gray-700 mb-1">
                    <Check className="text-green-600" size={16} />
                    <span className="font-semibold">Tu sitio estará disponible en:</span>
                  </div>
                  <a 
                    href={`https://${finalDomain}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-lg font-mono text-[#218089] hover:underline"
                  >
                    https://{finalDomain}
                    <ExternalLink size={16} />
                  </a>
                </motion.div>
              )}
            </div>

            {/* Sección 3: Correos Corporativos */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Correos Corporativos (Opcional)
              </label>
              <p className="text-xs text-gray-500 mb-4">
                Crea correos profesionales bajo tu dominio. Ejemplo: contacto@{finalDomain || 'tudominio.com'}
              </p>

              <div className="space-y-3">
                {emails.map((email, index) => (
                  <div key={index} className="flex gap-2">
                    <div className="flex-1 flex gap-2">
                      <Mail className="text-gray-400 mt-3" size={20} />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => updateEmail(index, e.target.value)}
                        placeholder={generateEmailSuggestion(index)}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#218089] focus:border-transparent outline-none transition-all"
                      />
                    </div>
                    {emails.length > 1 && (
                      <button
                        onClick={() => removeEmail(index)}
                        className="px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                      >
                        Eliminar
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <button
                onClick={addEmailField}
                className="mt-3 px-4 py-2 text-sm text-[#218089] hover:bg-blue-50 rounded-lg transition-all font-semibold"
              >
                + Agregar otro correo
              </button>
            </div>

            {/* Botones de acción */}
            <div className="flex gap-4 pt-6 border-t border-gray-200">
              <button
                onClick={() => navigate(-1)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
              >
                Cancelar
              </button>
              
              <button
                onClick={handlePublish}
                disabled={!isFormValid() || isPublishing || publishSuccess}
                className={`flex-1 px-6 py-3 rounded-lg font-bold transition-all flex items-center justify-center gap-2 ${
                  isFormValid() && !isPublishing && !publishSuccess
                    ? 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:shadow-xl hover:scale-105'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {isPublishing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Publicando...
                  </>
                ) : publishSuccess ? (
                  <>
                    <Check size={20} />
                    ¡Publicado!
                  </>
                ) : (
                  <>
                    <Globe size={20} />
                    Publicar Sitio Web
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Información adicional */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-200"
        >
          <h3 className="font-bold text-gray-800 mb-2">📋 ¿Qué sucede al publicar?</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <Check className="text-green-600 mt-0.5" size={16} />
              <span>Tu sitio será desplegado en nuestros servidores</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="text-green-600 mt-0.5" size={16} />
              <span>El dominio elegido será configurado automáticamente</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="text-green-600 mt-0.5" size={16} />
              <span>Los correos corporativos serán creados y estarán listos para usar</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="text-green-600 mt-0.5" size={16} />
              <span>Recibirás un email con los detalles de acceso y configuración</span>
            </li>
          </ul>
        </motion.div>
      </div>

      {/* Wizard Modal */}
      <PublishWizardModal
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
        userHasPlan={userHasPlan}
        onPublishSuccess={handleWizardSuccess}
      />
    </div>
  );
}