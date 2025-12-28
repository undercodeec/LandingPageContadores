import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Globe, Mail, Check, Sparkles, Server, ExternalLink, Loader2, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { useChatWidget } from '../contexts/ChatWidgetContext';
import { generateBuild, getDownloadZipUrl } from '../services/siteService';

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
  const { openChatWithMessage } = useChatWidget();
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
  const [buildProgress, setBuildProgress] = useState<'idle' | 'generating' | 'success' | 'error'>('idle');
  const [buildUrl, setBuildUrl] = useState<string | null>(null);
  
  // Estado para verificar si tiene plan activo
  const [userHasPlan, setUserHasPlan] = useState(false);

  // Detectar modo desarrollo
  const isDev = import.meta.env.DEV || import.meta.env.MODE === 'development';

  // Simular verificación de plan activo (TODO BACKEND: obtener esto del usuario)
  useEffect(() => {
    // TODO BACKEND: Verificar si el usuario tiene un plan activo
    // const checkUserPlan = async () => {
    //   const response = await fetch('/api/user/subscription');
    //   const data = await response.json();
    //   setUserHasPlan(data.hasActivePlan);
    // };
    // checkUserPlan();
    
    // Por ahora, simular que NO tiene plan para mostrar el chat con planes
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
      // Abrir el ChatWidget con mensaje especial para mostrar planes
      openChatWithMessage('__SHOW_PLANS__');
      return;
    }

    // Si tiene plan, publicar directamente
    setIsPublishing(true);

    // Obtener siteId del sessionStorage (guardado en saveToDatabase)
    const siteId = sessionStorage.getItem('currentSiteId');
    
    if (!siteId) {
      console.error('❌ No hay siteId guardado. El usuario debe guardar primero.');
      alert('⚠️ Error: Debes guardar los cambios antes de publicar.');
      setIsPublishing(false);
      return;
    }

    console.log('🚀 PUBLICANDO SITIO - siteId:', siteId);
    
    // Paso 1: Simular confirmación de pago (aquí iría la lógica real de pago)
    console.log('💳 Procesando pago...');
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('✅ Pago confirmado');

    // Paso 2: Generar el build HTML estático (DESPUÉS del pago - Opción A)
    setBuildProgress('generating');
    console.log('🏗️ Generando build...');
    
    const buildResult = await generateBuild(siteId);
    
    if (buildResult.success) {
      setBuildProgress('success');
      setBuildUrl(buildResult.buildUrl || null);
      console.log('✅ Build generado:', buildResult.buildUrl);
      console.log('📦 Archivos:', buildResult.files);
    } else {
      setBuildProgress('error');
      console.error('❌ Error generando build:', buildResult.error);
    }

    setIsPublishing(false);
    setPublishSuccess(true);

    // Mostrar resultado
    setTimeout(() => {
      if (buildResult.success) {
        const downloadUrl = getDownloadZipUrl(siteId);
        alert(
          `✅ ¡Sitio publicado exitosamente!\n\n` +
          `URL: https://${finalDomain}\n\n` +
          `Build generado: ${buildResult.buildUrl ? 'Listo en Storage' : 'Disponible para descarga'}\n\n` +
          `Descarga tu código: ${downloadUrl}`
        );
      } else {
        alert(
          `⚠️ Sitio publicado pero hubo un problema generando el build.\n\n` +
          `Error: ${buildResult.error}\n\n` +
          `El sitio se guardará y podrás generar el build más tarde.`
        );
      }
    }, 500);
  };

  // Función SOLO para desarrollo: simula pago y ejecuta build
  const handleDevPublish = async () => {
    console.log('🧪 [DEV] Simulando pago y publicación...');
    setIsPublishing(true);

    const siteId = sessionStorage.getItem('currentSiteId');
    
    if (!siteId) {
      console.error('❌ No hay siteId guardado. Guarda primero los cambios.');
      alert('⚠️ Primero debes guardar los cambios (botón Guardar en el editor).');
      setIsPublishing(false);
      return;
    }

    console.log('🧪 [DEV] siteId:', siteId);
    console.log('💳 [DEV] Simulando pago... (omitido)');
    
    // Generar build directamente (sin pago real)
    setBuildProgress('generating');
    console.log('🏗️ [DEV] Generando build...');
    
    const buildResult = await generateBuild(siteId);
    
    if (buildResult.success) {
      setBuildProgress('success');
      setBuildUrl(buildResult.buildUrl || null);
      console.log('✅ [DEV] Build generado:', buildResult.buildUrl);
      console.log('📦 [DEV] Archivos:', buildResult.files);
    } else {
      setBuildProgress('error');
      console.error('❌ [DEV] Error generando build:', buildResult.error);
    }

    setIsPublishing(false);
    setPublishSuccess(true);

    // Mostrar resultado
    setTimeout(() => {
      const downloadUrl = getDownloadZipUrl(siteId);
      if (buildResult.success) {
        alert(
          `🧪 [DEV] Build generado exitosamente!\n\n` +
          `siteId: ${siteId}\n` +
          `buildUrl: ${buildResult.buildUrl || 'N/A'}\n\n` +
          `Descarga ZIP: ${downloadUrl}\n\n` +
          `Revisa la consola para más detalles.`
        );
      } else {
        alert(`❌ [DEV] Error: ${buildResult.error}`);
      }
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

              {/* BOTÓN DEV - Solo visible en desarrollo */}
              {isDev && (
                <button
                  onClick={handleDevPublish}
                  disabled={isPublishing || publishSuccess}
                  className={`px-6 py-3 rounded-lg font-bold transition-all flex items-center justify-center gap-2 border-2 ${
                    !isPublishing && !publishSuccess
                      ? 'bg-purple-100 text-purple-700 border-purple-400 hover:bg-purple-200 hover:shadow-lg'
                      : 'bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed'
                  }`}
                  title="Solo en desarrollo: simula pago y genera build"
                >
                  {isPublishing ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-purple-600"></div>
                      Generando...
                    </>
                  ) : publishSuccess ? (
                    <>
                      <Check size={20} />
                      Build Listo
                    </>
                  ) : (
                    <>
                      🧪 DEV: Simular Pago
                    </>
                  )}
                </button>
              )}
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
    </div>
  );
}