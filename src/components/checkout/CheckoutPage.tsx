import { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useChatWidget } from '../../contexts/ChatWidgetContext';
import { mockPayment } from '../../services/paymentService';
import { CreatePaymentIntent } from '../../config/payment-gateways';
import { BankAccountsUpload } from '../BankAccountsUpload';
import { generateBuild, getDownloadZipUrl } from '../../services/siteService';
import { usePagoPlux } from '../../hooks/usePagoPlux';
import {
  CreditCard,
  Lock,
  ArrowLeft,
  Check,
  AlertCircle,
  Loader2,
  Package,
  Mail,
  Sparkles,
  Building2,
  User,
  MapPin,
  Phone,
  FileText,
  Landmark,
  QrCode,
  X
} from 'lucide-react';

// Plan definitions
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

type PaymentMethod = 'card' | 'payphone' | 'pagoplux' | 'transfer';
type PagoPluxPaymentType = 'button' | 'qr';

export function CheckoutPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { openChatWithMessage } = useChatWidget();
  const [searchParams] = useSearchParams();
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>('card');
  const [voucherFile, setVoucherFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  
  // PagoPlux specific states
  const [showQRModal, setShowQRModal] = useState(false);
  const [pagopluxPaymentType, setPagopluxPaymentType] = useState<PagoPluxPaymentType>('button');
  const [pagopluxButtonInitialized, setPagopluxButtonInitialized] = useState(false);
  
  // Billing Information
  const [billingInfo, setBillingInfo] = useState({
    fullName: '',
    email: user?.email || '',
    phone: '',
    identificationType: 'cedula', // cedula, ruc, passport
    identificationNumber: '',
    address: '',
    city: '',
    country: 'Ecuador',
    businessName: '', // Optional for RUC
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // DEV: Estados para prueba de build
  const isDev = true; // Modo desarrollo siempre habilitado para testing
  const [devBuildProgress, setDevBuildProgress] = useState<'idle' | 'building' | 'success' | 'error'>('idle');

  // Get selected plan
  const planParam = searchParams.get('plan');
  const selectedPlan = planParam && PLANS[planParam as keyof typeof PLANS] 
    ? PLANS[planParam as keyof typeof PLANS] 
    : null;

  // PagoPlux Hook Integration
  const handlePagoPluxSuccess = useCallback((response: any) => {
    console.log('✅ PagoPlux payment success:', response);
    setPaymentSuccess(true);
    navigate(`/payment-success?plan=${selectedPlan?.id || planParam}&transactionId=${response.detail?.idTransaccion || ''}`);
  }, [navigate, selectedPlan, planParam]);

  const handlePagoPluxError = useCallback((error: Error) => {
    console.error('❌ PagoPlux payment error:', error);
    alert(`Error en el pago: ${error.message}`);
  }, []);

  const {
    isLoading: isPagoPluxLoading,
    isButtonReady,
    qrData,
    paymentStatus,
    initPayboxButton,
    generateQR,
    reset: resetPagoPlux,
  } = usePagoPlux({
    amount: selectedPlan?.price || 0,
    description: selectedPlan?.name || 'Compra LandingPage.ec',
    customerName: billingInfo.fullName,
    customerEmail: billingInfo.email,
    customerPhone: billingInfo.phone,
    customerId: billingInfo.identificationNumber,
    businessName: 'LandingPage.ec',
    onSuccess: handlePagoPluxSuccess,
    onError: handlePagoPluxError,
    environment: 'sandbox', // Cambiar a 'production' cuando esté listo
  });

  useEffect(() => {
    if (!selectedPlan) {
      navigate('/dashboard/subscription');
    }
  }, [selectedPlan, navigate]);

  // Abrir ChatWidget automáticamente al entrar a checkout
  useEffect(() => {
    setTimeout(() => {
      openChatWithMessage('__CHECKOUT_WELCOME__');
    }, 800);
  }, []);

  // Función para recibir el voucher desde el ChatWidget
  const handleVoucherUpload = (file: File) => {
    setVoucherFile(file);
    console.log('📄 Voucher recibido:', file.name);
  };

  // Exponer función globalmente para que ChatWidget la llame
  useEffect(() => {
    (window as any).handleCheckoutVoucherUpload = handleVoucherUpload;
    return () => {
      delete (window as any).handleCheckoutVoucherUpload;
    };
  }, []);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!billingInfo.fullName.trim()) newErrors.fullName = 'Nombre requerido';
    if (!billingInfo.email.trim()) newErrors.email = 'Email requerido';
    if (!billingInfo.phone.trim()) newErrors.phone = 'Teléfono requerido';
    if (!billingInfo.identificationNumber.trim()) newErrors.identificationNumber = 'Identificación requerida';
    if (!billingInfo.address.trim()) newErrors.address = 'Dirección requerida';
    if (!billingInfo.city.trim()) newErrors.city = 'Ciudad requerida';

    // RUC validation
    if (billingInfo.identificationType === 'ruc' && !billingInfo.businessName.trim()) {
      newErrors.businessName = 'Razón social requerida para RUC';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);

    try {
      // Create payment intent for backend
      const paymentIntent: CreatePaymentIntent = {
        planId: selectedPlan.id,
        amount: selectedPlan.price,
        currency: 'USD',
        billingInfo: billingInfo as any,
        paymentGateway: selectedPaymentMethod === 'card' ? 'stripe' : selectedPaymentMethod,
        userId: user?.uid,
      };

      // In development mode, use mock payment
      // In production, replace with: await processPayment(paymentIntent);
      const result = await mockPayment(paymentIntent);

      if (result.success) {
        // Redirect to success page
        navigate(`/payment-success?plan=${selectedPlan.id}`);
      } else {
        throw new Error(result.error?.message || 'Payment failed');
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('Error procesando el pago. Por favor intenta de nuevo.');
      setIsProcessing(false);
    }
  };

  // 🧪 Función DEV: Simular pago y generar build
  const handleDevBuild = async () => {
    console.log('🧪 [DEV] Simulando pago y generando build...');
    setDevBuildProgress('building');

    const siteId = sessionStorage.getItem('currentSiteId');
    
    if (!siteId) {
      console.error('❌ [DEV] No hay siteId. El usuario debe guardar cambios primero.');
      alert('⚠️ [DEV] Primero ve al editor, haz cambios y presiona "Guardar Cambios".');
      setDevBuildProgress('error');
      return;
    }

    console.log('🧪 [DEV] siteId encontrado:', siteId);
    console.log('💳 [DEV] Simulando pago... (omitido)');
    console.log('🏗️ [DEV] Generando build...');
    
    const buildResult = await generateBuild(siteId);
    
    if (buildResult.success) {
      setDevBuildProgress('success');
      console.log('✅ [DEV] Build generado:', buildResult.data?.build_url);
      
      const downloadUrl = getDownloadZipUrl(siteId);
      alert(
        `🧪 [DEV] Build generado exitosamente!\n\n` +
        `siteId: ${siteId}\n` +
        `buildUrl: ${buildResult.data?.build_url || 'N/A'}\n\n` +
        `Descarga ZIP: ${downloadUrl}\n\n` +
        `Revisa la consola del servidor para más detalles.`
      );
    } else {
      setDevBuildProgress('error');
      console.error('❌ [DEV] Error:', buildResult.error);
      alert(`❌ [DEV] Error generando build:\n${buildResult.error}`);
    }
  };

  if (!selectedPlan) {
    return null;
  }

  const PlanIcon = selectedPlan.icon;
  const total = selectedPlan.price;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
          <Link
            to="/dashboard/subscription"
            className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 mb-4"
          >
            <ArrowLeft size={20} />
            Volver
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Finalizar Compra</h1>
          <p className="text-gray-600 mt-2">Completa tu información para procesar el pago de forma segura</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Payment Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Billing Information */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <FileText className="w-5 h-5 text-teal-600" />
                Información de Facturación
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <User className="inline w-4 h-4 mr-1" />
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      value={billingInfo.fullName}
                      onChange={(e) => setBillingInfo({ ...billingInfo, fullName: e.target.value })}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                        errors.fullName ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Juan Pérez"
                    />
                    {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={billingInfo.email}
                      onChange={(e) => setBillingInfo({ ...billingInfo, email: e.target.value })}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                        errors.email ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="correo@ejemplo.com"
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Phone className="inline w-4 h-4 mr-1" />
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    value={billingInfo.phone}
                    onChange={(e) => setBillingInfo({ ...billingInfo, phone: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                      errors.phone ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="+593 99 999 9999"
                  />
                  {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                </div>

                {/* Identification Type & Number */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tipo de Identificación *
                    </label>
                    <select
                      value={billingInfo.identificationType}
                      onChange={(e) => setBillingInfo({ ...billingInfo, identificationType: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="cedula">Cédula</option>
                      <option value="ruc">RUC</option>
                      <option value="passport">Pasaporte</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Número de Identificación *
                    </label>
                    <input
                      type="text"
                      value={billingInfo.identificationNumber}
                      onChange={(e) => setBillingInfo({ ...billingInfo, identificationNumber: e.target.value })}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                        errors.identificationNumber ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder={billingInfo.identificationType === 'cedula' ? '1234567890' : '1234567890001'}
                    />
                    {errors.identificationNumber && <p className="text-xs text-red-500 mt-1">{errors.identificationNumber}</p>}
                  </div>
                </div>

                {/* Business Name (if RUC) */}
                {billingInfo.identificationType === 'ruc' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Building2 className="inline w-4 h-4 mr-1" />
                      Razón Social *
                    </label>
                    <input
                      type="text"
                      value={billingInfo.businessName}
                      onChange={(e) => setBillingInfo({ ...billingInfo, businessName: e.target.value })}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                        errors.businessName ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Empresa S.A."
                    />
                    {errors.businessName && <p className="text-xs text-red-500 mt-1">{errors.businessName}</p>}
                  </div>
                )}

                {/* Address */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="inline w-4 h-4 mr-1" />
                    Dirección *
                  </label>
                  <input
                    type="text"
                    value={billingInfo.address}
                    onChange={(e) => setBillingInfo({ ...billingInfo, address: e.target.value })}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                      errors.address ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Av. Principal 123 y Calle Secundaria"
                  />
                  {errors.address && <p className="text-xs text-red-500 mt-1">{errors.address}</p>}
                </div>

                {/* City & Country */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ciudad *
                    </label>
                    <input
                      type="text"
                      value={billingInfo.city}
                      onChange={(e) => setBillingInfo({ ...billingInfo, city: e.target.value })}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                        errors.city ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="Quito"
                    />
                    {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      País
                    </label>
                    <input
                      type="text"
                      value={billingInfo.country}
                      onChange={(e) => setBillingInfo({ ...billingInfo, country: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>
              </form>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-teal-600" />
                Método de Pago
              </h2>

              <div className="space-y-4 mb-6">
                {/* Credit Card Option */}
                <label className={`flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedPaymentMethod === 'card' 
                    ? 'border-teal-500 bg-teal-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <input
                    type="radio"
                    name="payment-method"
                    value="card"
                    checked={selectedPaymentMethod === 'card'}
                    onChange={(e) => setSelectedPaymentMethod(e.target.value as PaymentMethod)}
                    className="w-4 h-4 text-teal-600"
                  />
                  <CreditCard className="w-6 h-6 text-gray-600" />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">Tarjeta de Crédito/Débito</p>
                    <p className="text-sm text-gray-500">Visa, Mastercard, American Express</p>
                  </div>
                </label>

                {/* PayPhone Option */}
                <label className={`flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedPaymentMethod === 'payphone' 
                    ? 'border-teal-500 bg-teal-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <input
                    type="radio"
                    name="payment-method"
                    value="payphone"
                    checked={selectedPaymentMethod === 'payphone'}
                    onChange={(e) => setSelectedPaymentMethod(e.target.value as PaymentMethod)}
                    className="w-4 h-4 text-teal-600"
                  />
                  <Phone className="w-6 h-6 text-gray-600" />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">PayPhone</p>
                    <p className="text-sm text-gray-500">Pago por botón de PayPhone</p>
                  </div>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-medium">
                    Recomendado
                  </span>
                </label>

                {/* PagoPlux Option */}
                <label className={`flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedPaymentMethod === 'pagoplux' 
                    ? 'border-teal-500 bg-teal-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <input
                    type="radio"
                    name="payment-method"
                    value="pagoplux"
                    checked={selectedPaymentMethod === 'pagoplux'}
                    onChange={(e) => setSelectedPaymentMethod(e.target.value as PaymentMethod)}
                    className="w-4 h-4 text-teal-600"
                  />
                  <CreditCard className="w-6 h-6 text-gray-600" />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">PagoPlux</p>
                    <p className="text-sm text-gray-500">Pasarela de pagos Ecuador</p>
                  </div>
                </label>

                {/* Transfer Option */}
                <label className={`flex items-center gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedPaymentMethod === 'transfer' 
                    ? 'border-teal-500 bg-teal-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <input
                    type="radio"
                    name="payment-method"
                    value="transfer"
                    checked={selectedPaymentMethod === 'transfer'}
                    onChange={(e) => setSelectedPaymentMethod(e.target.value as PaymentMethod)}
                    className="w-4 h-4 text-teal-600"
                  />
                  <Landmark className="w-6 h-6 text-gray-600" />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">Transferencia Bancaria</p>
                    <p className="text-sm text-gray-500">Realiza una transferencia a nuestra cuenta bancaria</p>
                  </div>
                </label>
              </div>

              {/* Payment Gateway Info */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <Lock className="inline w-4 h-4 mr-1" />
                  <strong>Pago 100% seguro:</strong> Toda la información es encriptada y procesada de forma segura.
                </p>
              </div>

              {/* 🏦 BANK TRANSFER SECTION - Displayed when transfer is selected */}
              {selectedPaymentMethod === 'transfer' && (
                <div className="mt-6">
                  <BankAccountsUpload />
                </div>
              )}

              {/* 🔴 PAGOPLUX SECTION - Button + QR Options */}
              {selectedPaymentMethod === 'pagoplux' && (
                <div className="mt-6">
                  <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 rounded-lg p-6">
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">Pagar con PagoPlux</h3>
                        <p className="text-sm text-gray-600">Elige tu método de pago preferido</p>
                      </div>
                    </div>
                    
                    {/* Payment Type Toggle */}
                    <div className="flex gap-2 mb-4">
                      <button
                        type="button"
                        onClick={() => setPagopluxPaymentType('button')}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium transition-all ${
                          pagopluxPaymentType === 'button'
                            ? 'bg-purple-600 text-white shadow-lg'
                            : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-purple-300'
                        }`}
                      >
                        <CreditCard className="w-4 h-4" />
                        Tarjeta
                      </button>
                      <button
                        type="button"
                        onClick={() => setPagopluxPaymentType('qr')}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium transition-all ${
                          pagopluxPaymentType === 'qr'
                            ? 'bg-purple-600 text-white shadow-lg'
                            : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-purple-300'
                        }`}
                      >
                        <QrCode className="w-4 h-4" />
                        Código QR
                      </button>
                    </div>

                    {/* Button Payment Option */}
                    {pagopluxPaymentType === 'button' && (
                      <div className="space-y-4">
                        {/* Paybox Button Container */}
                        <div 
                          id="ButtonPaybox" 
                          className="min-h-[60px] flex items-center justify-center bg-white rounded-lg border-2 border-dashed border-purple-300 p-4"
                        >
                          {isPagoPluxLoading ? (
                            <div className="flex items-center gap-2 text-purple-600">
                              <Loader2 className="w-5 h-5 animate-spin" />
                              <span className="text-sm font-medium">Inicializando PagoPlux...</span>
                            </div>
                          ) : isButtonReady ? (
                            <p className="text-sm text-green-600 font-medium">✓ Botón de pago cargado</p>
                          ) : (
                            <p className="text-sm text-gray-500">El botón de pago aparecerá aquí</p>
                          )}
                        </div>
                        
                        {/* Initialize Button */}
                        {!isButtonReady && !isPagoPluxLoading && (
                          <button
                            type="button"
                            onClick={() => initPayboxButton('ButtonPaybox')}
                            disabled={!billingInfo.fullName || !billingInfo.email}
                            className="w-full py-3 px-4 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                          >
                            <CreditCard className="w-4 h-4" />
                            Cargar Botón de Pago
                          </button>
                        )}
                        
                        {(!billingInfo.fullName || !billingInfo.email) && (
                          <p className="text-xs text-amber-600 text-center">
                            ⚠️ Completa tu nombre y email arriba para activar el pago
                          </p>
                        )}
                      </div>
                    )}

                    {/* QR Payment Option */}
                    {pagopluxPaymentType === 'qr' && (
                      <div className="space-y-4">
                        {qrData?.qrImage ? (
                          <div className="bg-white rounded-xl p-6 border-2 border-purple-200 flex flex-col items-center">
                            <img 
                              src={qrData.qrImage} 
                              alt="Código QR de pago" 
                              className="w-48 h-48 object-contain mb-4"
                            />
                            <p className="text-sm text-gray-600 text-center mb-2">
                              Escanea este código con la app de tu banco
                            </p>
                            <div className="bg-purple-100 rounded-lg px-4 py-2">
                              <span className="text-lg font-bold text-purple-700">
                                ${total.toFixed(2)} USD
                              </span>
                            </div>
                            {paymentStatus === 'pending' && (
                              <div className="mt-4 flex items-center gap-2 text-amber-600">
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span className="text-sm">Esperando confirmación de pago...</span>
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="bg-white rounded-xl p-6 border-2 border-dashed border-purple-300 flex flex-col items-center">
                            <QrCode className="w-16 h-16 text-purple-300 mb-4" />
                            <p className="text-sm text-gray-500 text-center mb-4">
                              Genera un código QR para pagar desde tu app bancaria
                            </p>
                            <button
                              type="button"
                              onClick={generateQR}
                              disabled={isPagoPluxLoading || !billingInfo.fullName || !billingInfo.email || !billingInfo.identificationNumber}
                              className="py-3 px-6 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                              {isPagoPluxLoading ? (
                                <>
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                  Generando QR...
                                </>
                              ) : (
                                <>
                                  <QrCode className="w-4 h-4" />
                                  Generar Código QR
                                </>
                              )}
                            </button>
                            {(!billingInfo.fullName || !billingInfo.email || !billingInfo.identificationNumber) && (
                              <p className="text-xs text-amber-600 text-center mt-3">
                                ⚠️ Completa nombre, email y cédula para generar el QR
                              </p>
                            )}
                          </div>
                        )}
                        
                        {qrData?.linkPago && (
                          <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
                            <p className="text-xs text-blue-700 text-center">
                              También puedes{' '}
                              <a 
                                href={qrData.linkPago} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="underline font-semibold hover:text-blue-900"
                              >
                                abrir el link de pago
                              </a>
                              {' '}directamente
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Info Note */}
                    <div className="mt-4 flex items-start gap-2 bg-white rounded-lg p-3">
                      <AlertCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-gray-600">
                        <strong>Ambiente:</strong> Sandbox (pruebas). Los pagos no son reales hasta configurar producción.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={isProcessing}
              className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-bold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Procesando Pago...
                </>
              ) : (
                <>
                  <Lock size={20} />
                  Procesar Pago Seguro
                </>
              )}
            </button>

            {/* 🧪 BOTÓN DEV - Solo visible en desarrollo */}
            {isDev && (
              <div className="p-4 bg-yellow-50 border-2 border-dashed border-yellow-400 rounded-lg">
                <p className="text-xs text-yellow-700 mb-3 font-semibold">🧪 MODO DESARROLLO</p>
                <button
                  onClick={handleDevBuild}
                  disabled={devBuildProgress === 'building'}
                  className={`w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold transition-all ${
                    devBuildProgress === 'building'
                      ? 'bg-yellow-300 text-yellow-800 cursor-wait'
                      : devBuildProgress === 'success'
                      ? 'bg-green-500 text-white'
                      : devBuildProgress === 'error'
                      ? 'bg-red-500 text-white hover:bg-red-600'
                      : 'bg-purple-600 text-white hover:bg-purple-700 hover:shadow-lg'
                  }`}
                >
                  {devBuildProgress === 'building' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Generando Build...
                    </>
                  ) : devBuildProgress === 'success' ? (
                    <>
                      <Check className="w-5 h-5" />
                      Build Generado!
                    </>
                  ) : devBuildProgress === 'error' ? (
                    <>
                      <AlertCircle className="w-5 h-5" />
                      Error - Reintentar
                    </>
                  ) : (
                    <>
                      🧪 DEV: Simular Pago y Generar Build
                    </>
                  )}
                </button>
                <p className="text-xs text-yellow-600 mt-2 text-center">
                  Omite el pago real y genera el HTML estático directamente
                </p>
              </div>
            )}

            {/* Security Info */}
            <div className="text-center text-sm text-gray-500">
              <Lock className="inline w-4 h-4 mr-1" />
              Tu información está protegida con cifrado SSL de 256 bits
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Resumen de Compra</h2>

              {/* Plan Details */}
              <div className="flex gap-4 mb-6 pb-6 border-b border-gray-200">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <PlanIcon className="w-6 h-6 text-teal-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">
                    {selectedPlan.name}
                  </h3>
                  <p className="text-sm text-gray-600">{selectedPlan.description}</p>
                </div>
              </div>

              {/* Features */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <p className="text-sm font-medium text-gray-700 mb-3">Incluye:</p>
                <div className="space-y-2">
                  {selectedPlan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-xl font-bold text-gray-900">
                  <span>Total a Pagar:</span>
                  <span>${total.toFixed(2)} USD</span>
                </div>
                <p className="text-xs text-gray-500 text-center">
                  * IVA incluido
                </p>
              </div>

              {/* Money Back Guarantee */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-green-900">Garantía de Satisfacción</p>
                    <p className="text-xs text-green-700 mt-1">
                      30 días de garantía o te devolvemos tu dinero
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 🔴 QR CODE MODAL - For Hybrid Mode */}
      {showQRModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-6 text-white">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-2xl font-bold">Escanea para Pagar</h3>
                <button
                  onClick={() => setShowQRModal(false)}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <p className="text-sm text-purple-100">
                Usa la app de tu banco o billetera digital
              </p>
            </div>

            {/* Modal Body */}
            <div className="p-8">
              {isPagoPluxLoading ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <Loader2 className="w-16 h-16 text-purple-600 animate-spin mb-4" />
                  <p className="text-gray-600 font-medium">Generando código QR...</p>
                  <p className="text-sm text-gray-500 mt-2">Esto tomará solo unos segundos</p>
                </div>
              ) : qrData?.qrImage ? (
                <div className="space-y-6">
                  {/* QR Code Display */}
                  <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 flex items-center justify-center border-2 border-purple-200">
                    <img
                      src={qrData.qrImage}
                      alt="Código QR de pago"
                      className="w-64 h-64 object-contain"
                    />
                  </div>

                  {/* Instructions */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="font-bold text-purple-600">1</span>
                      </div>
                      <p className="text-gray-700">Abre la app de tu banco o billetera digital</p>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="font-bold text-purple-600">2</span>
                      </div>
                      <p className="text-gray-700">Busca la opción de pago con QR</p>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="font-bold text-purple-600">3</span>
                      </div>
                      <p className="text-gray-700">Escanea el código y confirma el pago</p>
                    </div>
                  </div>

                  {/* Amount Display */}
                  <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg p-4 border border-teal-200">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Monto a pagar:</span>
                      <span className="text-2xl font-bold text-teal-700">${total.toFixed(2)} USD</span>
                    </div>
                  </div>

                  {/* Security Notice */}
                  <div className="flex items-start gap-2 bg-blue-50 rounded-lg p-3 border border-blue-200">
                    <Lock className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-blue-800">
                      Este código QR es único y seguro. Expirará en 15 minutos.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12">
                  <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
                  <p className="text-gray-600 font-medium">Error al generar el código QR</p>
                  <p className="text-sm text-gray-500 mt-2">Por favor intenta de nuevo</p>
                  <button
                    onClick={() => setShowQRModal(false)}
                    className="mt-6 px-6 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
                  >
                    Cerrar
                  </button>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            {qrData?.qrImage && !isPagoPluxLoading && (
              <div className="bg-gray-50 p-4 border-t border-gray-200">
                <button
                  onClick={() => setShowQRModal(false)}
                  className="w-full px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors"
                >
                  Cancelar
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}