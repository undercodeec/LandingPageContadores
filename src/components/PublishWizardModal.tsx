import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Package,
  Mail,
  Sparkles,
  CreditCard,
  Building2,
  Check,
  Upload,
  Loader2,
  ExternalLink,
  ArrowRight,
  ArrowLeft,
  Globe
} from 'lucide-react';
import { useChatWidget } from '../contexts/ChatWidgetContext';

// Plan definitions (mismos que CheckoutPage)
const PLANS = {
  'landing-page': {
    id: 'landing-page',
    name: 'Landing Page Profesional',
    price: 180,
    priceText: '$180',
    priceDetail: 'USD',
    description: 'Tu máquina automática de generar leads',
    icon: Package,
    features: [
      'Hosting Premium incluido',
      'Dominio .com',
      'Diseño 100% Personalizado',
      'Copywriting Persuasivo',
    ],
  },
  'email-corporativo': {
    id: 'email-corporativo',
    name: 'Email Profesional Clientes Premium',
    price: 39,
    priceText: '$39',
    priceDetail: 'USD/AÑO',
    description: 'Credibilidad instantánea',
    icon: Mail,
    features: [
      '5 cuentas corporativas',
      'Cifrado de seguridad',
      'Backup automático',
      'Compatibilidad total',
    ],
  },
  'paquete-completo': {
    id: 'paquete-completo',
    name: 'Presencia Digital Profesional Total',
    price: 200,
    priceText: '$200',
    priceDetail: 'USD',
    description: 'Web + Email - Combinación completa',
    icon: Sparkles,
    features: [
      'Landing Page Profesional',
      '5 Emails corporativos',
      'Hosting y dominio incluidos',
      'Soporte prioritario',
    ],
  },
};

type Step = 'select-plan' | 'select-payment' | 'transfer-upload' | 'card-payment' | 'success-transfer' | 'success-card';
type PaymentMethod = 'card' | 'transfer';

interface PublishWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  userHasPlan: boolean;
  onPublishSuccess?: () => void;
}

// Datos bancarios para transferencia
const BANK_DATA = {
  bank: 'Banco Pichincha',
  accountType: 'Cuenta Corriente',
  accountNumber: '2100123456',
  accountHolder: 'LandingPage.ec S.A.',
  ruc: '1792345678001',
};

export function PublishWizardModal({ isOpen, onClose, userHasPlan, onPublishSuccess }: PublishWizardModalProps) {
  const [currentStep, setCurrentStep] = useState<Step>('select-plan');
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod | null>(null);
  const [voucherFile, setVoucherFile] = useState<File | null>(null);
  const [voucherPreview, setVoucherPreview] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState<string>('');
  
  const { openChatWithMessage } = useChatWidget();

  // Reset wizard cuando se abre
  useEffect(() => {
    if (isOpen) {
      if (userHasPlan) {
        // Si ya tiene plan, ir directo a publicar
        handleDirectPublish();
      } else {
        setCurrentStep('select-plan');
        setSelectedPlan(null);
        setSelectedPaymentMethod(null);
        setVoucherFile(null);
        setVoucherPreview(null);
        
        // Abrir ChatWidget con mensaje contextual
        setTimeout(() => {
          openChatWithMessage('¡Tu sitio se ve genial! Para publicarlo, necesitas elegir el plan que mejor se adapte a ti. Te estoy mostrando las opciones disponibles 🚀');
        }, 500);
      }
    }
  }, [isOpen, userHasPlan]);

  const handleDirectPublish = () => {
    setCurrentStep('success-card');
    const mockUrl = `www.tusitio-${Math.random().toString(36).substr(2, 6)}.com`;
    setGeneratedUrl(mockUrl);
    
    setTimeout(() => {
      openChatWithMessage(`¡Excelente! Tu sitio ya está publicado y puedes visitarlo en: ${mockUrl}. También te hemos enviado los accesos de hosting a tu correo 📧`);
    }, 800);
  };

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId);
    setCurrentStep('select-payment');
    
    const plan = PLANS[planId as keyof typeof PLANS];
    setTimeout(() => {
      openChatWithMessage(`¡Perfecto! Has elegido ${plan.name}. Ahora, ¿cómo deseas realizar tu inversión de ${plan.priceText}? 💳🏦`);
    }, 500);
  };

  const handlePaymentMethodSelect = (method: PaymentMethod) => {
    setSelectedPaymentMethod(method);
    
    if (method === 'transfer') {
      setCurrentStep('transfer-upload');
      setTimeout(() => {
        openChatWithMessage('¡Genial! Para completar tu pago por transferencia, necesito que subas el comprobante de pago. Te muestro los datos bancarios 📄');
      }, 500);
    } else {
      setCurrentStep('card-payment');
      setTimeout(() => {
        openChatWithMessage('Perfecto, ahora procesaremos tu pago de forma segura con PagoPlux. Solo toma unos segundos 🔒✨');
      }, 500);
    }
  };

  const handleVoucherUpload = (file: File) => {
    setVoucherFile(file);
    
    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setVoucherPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleVoucherUpload(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && (file.type.startsWith('image/') || file.type === 'application/pdf')) {
      handleVoucherUpload(file);
    }
  };

  const handleSubmitTransfer = async () => {
    if (!voucherFile) return;
    
    setIsProcessing(true);
    
    setTimeout(() => {
      openChatWithMessage('¡Recibido! Estamos verificando tu pago. En 10-30 minutos te contactaremos para confirmar la publicación de tu sitio 📞');
    }, 500);
    
    // Simular envío
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    setCurrentStep('success-transfer');
  };

  const handleCardPayment = async () => {
    setIsProcessing(true);
    
    setTimeout(() => {
      openChatWithMessage('Procesando tu pago de forma segura... ⏳');
    }, 300);
    
    // Simular pago con PagoPlux
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const mockUrl = `www.tusitio-${Math.random().toString(36).substr(2, 6)}.com`;
    setGeneratedUrl(mockUrl);
    
    setIsProcessing(false);
    setCurrentStep('success-card');
    
    setTimeout(() => {
      openChatWithMessage(`¡Pago exitoso! 🎉 Tu sitio estará en línea en unos minutos. Puedes visitarlo en: ${mockUrl}. Te hemos enviado los accesos de hosting a tu correo 📧`);
    }, 800);
  };

  const handleClose = () => {
    if (currentStep === 'success-card' || currentStep === 'success-transfer') {
      onPublishSuccess?.();
    }
    onClose();
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 'select-plan':
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Elige tu Plan
              </h2>
              <p className="text-gray-600">
                Selecciona el plan que mejor se adapte a tus necesidades
              </p>
            </div>

            <div className="grid gap-4">
              {Object.values(PLANS).map((plan) => {
                const Icon = plan.icon;
                return (
                  <motion.button
                    key={plan.id}
                    onClick={() => handlePlanSelect(plan.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative bg-white border-2 border-gray-200 rounded-xl p-6 text-left hover:border-teal-500 hover:shadow-lg transition-all group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 mb-1">{plan.name}</h3>
                        <p className="text-sm text-gray-600 mb-3">{plan.description}</p>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                          {plan.features.slice(0, 2).map((feature, idx) => (
                            <span key={idx} className="text-xs bg-teal-50 text-teal-700 px-2 py-1 rounded-full">
                              {feature}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold text-teal-600">{plan.priceText}</span>
                          <span className="text-sm text-gray-500">{plan.priceDetail}</span>
                        </div>
                      </div>
                      
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-teal-500 group-hover:translate-x-1 transition-all" />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        );

      case 'select-payment':
        const plan = selectedPlan ? PLANS[selectedPlan as keyof typeof PLANS] : null;
        
        return (
          <div className="space-y-6">
            <button
              onClick={() => setCurrentStep('select-plan')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Cambiar plan
            </button>

            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Método de Pago
              </h2>
              <p className="text-gray-600">
                Total a pagar: <span className="font-bold text-teal-600">{plan?.priceText}</span>
              </p>
            </div>

            <div className="grid gap-4">
              <motion.button
                onClick={() => handlePaymentMethodSelect('card')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 text-left hover:border-teal-500 hover:shadow-lg transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <CreditCard className="w-7 h-7 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 mb-1">Tarjeta de Crédito/Débito</h3>
                    <p className="text-sm text-gray-600">Pago inmediato y seguro</p>
                    
                    <div className="flex gap-2 mt-3">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Visa.svg" alt="Visa" className="h-6" />
                      <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
                    </div>
                  </div>
                  
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-teal-500 group-hover:translate-x-1 transition-all" />
                </div>
              </motion.button>

              <motion.button
                onClick={() => handlePaymentMethodSelect('transfer')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-white border-2 border-gray-200 rounded-xl p-6 text-left hover:border-teal-500 hover:shadow-lg transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Building2 className="w-7 h-7 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 mb-1">Transferencia Bancaria</h3>
                    <p className="text-sm text-gray-600">Validación en 10-30 minutos</p>
                  </div>
                  
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-teal-500 group-hover:translate-x-1 transition-all" />
                </div>
              </motion.button>
            </div>
          </div>
        );

      case 'transfer-upload':
        return (
          <div className="space-y-6">
            <button
              onClick={() => setCurrentStep('select-payment')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Cambiar método de pago
            </button>

            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Datos Bancarios
              </h2>
              <p className="text-gray-600">
                Realiza la transferencia y sube el comprobante
              </p>
            </div>

            {/* Datos bancarios */}
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 border-2 border-teal-200">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-700 font-medium">Banco:</span>
                  <span className="font-bold text-gray-900">{BANK_DATA.bank}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700 font-medium">Tipo de Cuenta:</span>
                  <span className="font-bold text-gray-900">{BANK_DATA.accountType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700 font-medium">Número de Cuenta:</span>
                  <span className="font-bold text-gray-900">{BANK_DATA.accountNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700 font-medium">Titular:</span>
                  <span className="font-bold text-gray-900">{BANK_DATA.accountHolder}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700 font-medium">RUC:</span>
                  <span className="font-bold text-gray-900">{BANK_DATA.ruc}</span>
                </div>
                <div className="flex justify-between pt-3 border-t-2 border-teal-300">
                  <span className="text-gray-700 font-medium">Monto:</span>
                  <span className="text-2xl font-bold text-teal-600">
                    {selectedPlan ? PLANS[selectedPlan as keyof typeof PLANS].priceText : ''}
                  </span>
                </div>
              </div>
            </div>

            {/* Upload Area */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900">Subir Comprobante</h3>
              
              <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                  isDragging 
                    ? 'border-teal-500 bg-teal-50' 
                    : voucherPreview 
                    ? 'border-green-500 bg-green-50' 
                    : 'border-gray-300 bg-gray-50'
                }`}
              >
                {voucherPreview ? (
                  <div className="space-y-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-8 h-8 text-green-600" />
                    </div>
                    <p className="text-green-700 font-medium">{voucherFile?.name}</p>
                    <button
                      onClick={() => {
                        setVoucherFile(null);
                        setVoucherPreview(null);
                      }}
                      className="text-sm text-gray-600 hover:text-gray-900 underline"
                    >
                      Cambiar archivo
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-700 font-medium mb-2">
                      Arrastra tu comprobante aquí
                    </p>
                    <p className="text-sm text-gray-500 mb-4">
                      o haz clic para seleccionar (JPG, PNG, PDF)
                    </p>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={handleFileInputChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                  </>
                )}
              </div>

              <button
                onClick={handleSubmitTransfer}
                disabled={!voucherFile || isProcessing}
                className={`w-full px-6 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                  voucherFile && !isProcessing
                    ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white hover:shadow-xl hover:scale-105'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Check className="w-5 h-5" />
                    Enviar Comprobante
                  </>
                )}
              </button>
            </div>
          </div>
        );

      case 'card-payment':
        return (
          <div className="space-y-6">
            <button
              onClick={() => setCurrentStep('select-payment')}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Cambiar método de pago
            </button>

            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Pago Seguro
              </h2>
              <p className="text-gray-600">
                Procesando con PagoPlux 🔒
              </p>
            </div>

            {/* Placeholder para PagoPlux */}
            <div className="bg-white border-2 border-gray-200 rounded-xl p-8">
              <div className="text-center space-y-6">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto">
                  <CreditCard className="w-10 h-10 text-white" />
                </div>
                
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Integración PagoPlux</h3>
                  <p className="text-sm text-gray-600">
                    Aquí se mostrará el botón de pago de PagoPlux
                  </p>
                </div>

                {/* Contenedor ButtonPaybox obligatorio */}
                <div id="ButtonPaybox" className="min-h-[60px] flex items-center justify-center">
                  {/* El botón de PagoPlux se inyectará aquí */}
                  <div className="text-gray-400 text-sm">
                    Contenedor ButtonPaybox
                  </div>
                </div>

                {/* Botón demo para simular pago */}
                <button
                  onClick={handleCardPayment}
                  disabled={isProcessing}
                  className={`w-full px-6 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                    !isProcessing
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-xl hover:scale-105'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Procesando pago...
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5" />
                      Pagar con PagoPlux (Demo)
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        );

      case 'success-transfer':
        return (
          <div className="text-center space-y-6 py-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.6 }}
              className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center mx-auto"
            >
              <Check className="w-12 h-12 text-white" />
            </motion.div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                ¡Comprobante Recibido!
              </h2>
              <p className="text-gray-600 max-w-md mx-auto">
                Estamos verificando tu pago. En <span className="font-bold text-teal-600">10-30 minutos</span> te contactaremos para confirmar la publicación de tu sitio web.
              </p>
            </div>

            <div className="bg-teal-50 border-2 border-teal-200 rounded-xl p-6 max-w-md mx-auto">
              <p className="text-sm text-teal-800">
                📧 Recibirás un correo electrónico con la confirmación y los próximos pasos.
              </p>
            </div>

            <button
              onClick={handleClose}
              className="px-8 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all"
            >
              Entendido
            </button>
          </div>
        );

      case 'success-card':
        return (
          <div className="text-center space-y-6 py-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.6 }}
              className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto"
            >
              <Check className="w-12 h-12 text-white" />
            </motion.div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                ¡Pago Exitoso! 🎉
              </h2>
              <p className="text-gray-600 max-w-md mx-auto mb-6">
                Tu sitio estará en línea en unos minutos. Puedes visitarlo en:
              </p>
              
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 border-2 border-teal-300 rounded-xl p-4 max-w-md mx-auto">
                <div className="flex items-center justify-center gap-3">
                  <Globe className="w-5 h-5 text-teal-600" />
                  <a
                    href={`https://${generatedUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-bold text-teal-600 hover:text-teal-700 flex items-center gap-2"
                  >
                    {generatedUrl}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 max-w-md mx-auto">
              <p className="text-sm text-blue-800">
                📧 Te hemos enviado los accesos de hosting a tu correo electrónico.
              </p>
            </div>

            <button
              onClick={handleClose}
              className="px-8 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all"
            >
              ¡Genial, gracias!
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
                <h1 className="text-xl font-bold text-gray-900">
                  Publicar Sitio Web
                </h1>
                <button
                  onClick={handleClose}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              {/* Content */}
              <div className="px-6 py-8">
                {renderStepContent()}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
