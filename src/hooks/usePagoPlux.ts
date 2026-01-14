/**
 * usePagoPlux Hook
 * 
 * Hook personalizado para manejar la integración con PagoPlux
 * Soporta tanto botón Paybox Web como QR Code
 */

import { useState, useCallback, useEffect, useRef } from 'react';

// Declare global PagoPlux types
declare global {
  interface Window {
    Paybox?: {
      init: (containerId: string, config: PagoPluxConfig) => void;
    };
    jQuery?: any;
    $?: any;
  }
}

export interface PagoPluxConfig {
  // Credenciales (se obtienen del backend)
  paybox_environment?: 'sandbox' | 'production';
  
  // Información del pago
  paybox_requerido: boolean;
  paybox_nombre_establecimiento: string;
  paybox_monto: number;
  paybox_base_cero: number;
  paybox_base_doce: number;
  paybox_descripcion: string;
  paybox_language: string;
  paybox_pago_inmediato: boolean;
  paybox_id_transaccion?: string;
  
  // Información del cliente
  paybox_send_name: string;
  paybox_send_mail: string;
  paybox_send_phone?: string;
  paybox_direccion?: string;
  paybox_identificacion?: string;
  
  // Callbacks
  onAuthorize?: (response: PagoPluxResponse) => void;
  onError?: (error: PagoPluxError) => void;
}

export interface PagoPluxResponse {
  success: boolean;
  token?: string;
  estado?: string;
  detail?: {
    idTransaccion?: string;
    monto?: number;
    codigoAutorizacion?: string;
    fechaPago?: string;
    binCard?: string;
    lastFourDigits?: string;
    brand?: string;
  };
  message?: string;
}

export interface PagoPluxError {
  code: string;
  message: string;
}

interface UsePagoPluxOptions {
  amount: number;
  description: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerId: string;
  businessName?: string;
  onSuccess: (response: PagoPluxResponse) => void;
  onError: (error: Error) => void;
  environment?: 'sandbox' | 'production';
}

interface QRResponse {
  success: boolean;
  qrImage?: string;
  linkPago?: string;
  idTransaccion?: string;
  monto?: number;
  error?: string;
}

// API Base URL - uses environment variable or fallback
const API_BASE_URL = (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_API_URL) || 'http://localhost:3001';

export function usePagoPlux(options: UsePagoPluxOptions) {
  const {
    amount,
    description,
    customerName,
    customerEmail,
    customerPhone,
    customerId,
    businessName = 'LandingPage.ec',
    onSuccess,
    onError,
    environment = 'sandbox',
  } = options;

  const [isLoading, setIsLoading] = useState(false);
  const [isButtonReady, setIsButtonReady] = useState(false);
  const [qrData, setQrData] = useState<QRResponse | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');
  const transactionIdRef = useRef<string | null>(null);
  const pollingIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Generate unique transaction ID
  const generateTransactionId = useCallback(() => {
    return `TX_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }, []);

  /**
   * Initialize Paybox Web Button
   * This injects the PagoPlux button into the container
   */
  const initPayboxButton = useCallback((containerId: string = 'ButtonPaybox') => {
    setIsLoading(true);
    
    try {
      // Check if PagoPlux script is loaded
      if (typeof window.$ === 'undefined' && typeof window.jQuery === 'undefined') {
        throw new Error('jQuery no está cargado. Asegúrate de incluir el script de jQuery.');
      }

      const transactionId = generateTransactionId();
      transactionIdRef.current = transactionId;

      // Calculate tax breakdown (assuming 12% IVA for Ecuador)
      const baseWithTax = amount / 1.12;
      const base12 = parseFloat(baseWithTax.toFixed(2));
      const base0 = 0;

      // PagoPlux data configuration
      const payboxData = {
        // Environment
        paybox_environment: environment,
        
        // Required configuration
        paybox_requerido: true,
        paybox_nombre_establecimiento: businessName,
        paybox_monto: amount,
        paybox_base_cero: base0,
        paybox_base_doce: base12,
        paybox_descripcion: description,
        paybox_language: 'es',
        paybox_pago_inmediato: true,
        paybox_id_transaccion: transactionId,
        
        // Customer data
        paybox_send_name: customerName,
        paybox_send_mail: customerEmail,
        paybox_send_phone: customerPhone,
        paybox_direccion: '',
        paybox_identificacion: customerId,
        
        // Test mode (for sandbox)
        paybox_cobro_prueba: environment === 'sandbox',
      };

      // Define global onAuthorize callback
      (window as any).onAuthorize = (response: any) => {
        console.log('✅ PagoPlux onAuthorize:', response);
        
        if (response && (response.estado === 'Aprobado' || response.success)) {
          setPaymentStatus('success');
          onSuccess({
            success: true,
            estado: response.estado,
            detail: {
              idTransaccion: response.id_transaccion || transactionId,
              monto: response.monto || amount,
              codigoAutorizacion: response.codigo_autorizacion,
              fechaPago: response.fecha,
              binCard: response.bin,
              lastFourDigits: response.lastFour,
              brand: response.marca,
            },
          });
        } else {
          setPaymentStatus('error');
          onError(new Error(response?.message || 'Pago rechazado'));
        }
      };

      // Inject PagoPlux button using jQuery
      const $ = window.$ || window.jQuery;
      
      // Clear container first
      $(`#${containerId}`).empty();
      
      // Create data object for PagoPlux
      const data = {
        PayboxRequerido: payboxData.paybox_requerido,
        PayboxIdTransaccion: payboxData.paybox_id_transaccion,
        PayboxSendname: payboxData.paybox_send_name,
        PayboxSendmail: payboxData.paybox_send_mail,
        PayboxRename: payboxData.paybox_nombre_establecimiento,
        PayboxBase0: payboxData.paybox_base_cero,
        PayboxBase12: payboxData.paybox_base_doce,
        PayboxDescription: payboxData.paybox_descripcion,
        PayboxLanguage: payboxData.paybox_language,
        PayboxPagoInmediato: payboxData.paybox_pago_inmediato,
        PayboxClientPhone: payboxData.paybox_send_phone,
        PayboxClientIdentification: payboxData.paybox_identificacion,
        PayboxCobroPrueba: payboxData.paybox_cobro_prueba,
        // Callback
        onAuthorize: (window as any).onAuthorize,
      };

      // Store in window for PagoPlux script access
      (window as any).Data = data;

      // Check if PagoPlux init function exists
      if (typeof (window as any).Paybox !== 'undefined' && typeof (window as any).Paybox.init === 'function') {
        (window as any).Paybox.init(containerId, data);
        setIsButtonReady(true);
      } else {
        // Fallback: Create a styled button that opens PagoPlux
        const buttonHtml = `
          <button 
            id="pagoplux-pay-btn"
            class="pagoplux-button"
            style="
              background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
              color: white;
              border: none;
              padding: 14px 28px;
              border-radius: 8px;
              font-size: 16px;
              font-weight: 600;
              cursor: pointer;
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 8px;
              width: 100%;
              transition: all 0.2s ease;
              box-shadow: 0 4px 6px -1px rgba(99, 102, 241, 0.3);
            "
            onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 12px -2px rgba(99, 102, 241, 0.4)';"
            onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 6px -1px rgba(99, 102, 241, 0.3)';"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
              <line x1="1" y1="10" x2="23" y2="10"/>
            </svg>
            Pagar con PagoPlux - $${amount.toFixed(2)}
          </button>
        `;
        
        $(`#${containerId}`).html(buttonHtml);
        
        // Add click handler
        $(`#${containerId} #pagoplux-pay-btn`).on('click', function() {
          // For now, show that the integration is pending real credentials
          console.log('🔸 PagoPlux Button clicked - Data:', data);
          alert('⚠️ El botón de PagoPlux está configurado.\n\nPara que funcione completamente, necesitas:\n1. Credenciales reales de PagoPlux\n2. Cambiar a ambiente de producción');
        });
        
        setIsButtonReady(true);
      }

      setIsLoading(false);
      console.log('✅ Paybox button initialized with config:', payboxData);
      
    } catch (error) {
      console.error('❌ Error initializing Paybox button:', error);
      setIsLoading(false);
      onError(error instanceof Error ? error : new Error('Error al inicializar botón de pago'));
    }
  }, [amount, description, customerName, customerEmail, customerPhone, customerId, businessName, environment, onSuccess, onError, generateTransactionId]);

  /**
   * Generate QR Code via backend API
   */
  const generateQR = useCallback(async () => {
    setIsLoading(true);
    setPaymentStatus('pending');
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/payments/pagoplux/qr`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          monto: amount,
          cedula: customerId,
          correo: customerEmail,
          nombre: customerName,
          descripcion: description,
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        setQrData({
          success: true,
          qrImage: data.qrImage ? `data:image/png;base64,${data.qrImage}` : undefined,
          linkPago: data.linkPago,
          idTransaccion: data.idTransaccion,
          monto: data.monto || amount,
        });
        transactionIdRef.current = data.idTransaccion;
        
        // Start polling for payment status
        startStatusPolling(data.idTransaccion);
        
        console.log('✅ QR generated successfully:', data.idTransaccion);
      } else {
        throw new Error(data.error || 'Error al generar QR');
      }
      
    } catch (error) {
      console.error('❌ Error generating QR:', error);
      setQrData({
        success: false,
        error: error instanceof Error ? error.message : 'Error desconocido',
      });
      setPaymentStatus('error');
      onError(error instanceof Error ? error : new Error('Error al generar QR'));
    } finally {
      setIsLoading(false);
    }
  }, [amount, customerId, customerEmail, customerName, description, onError]);

  /**
   * Check payment status via backend
   */
  const checkPaymentStatus = useCallback(async (transactionId: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/payments/pagoplux/status/${transactionId}`);
      const data = await response.json();
      
      if (data.success && data.status === 'completed') {
        setPaymentStatus('success');
        stopStatusPolling();
        onSuccess({
          success: true,
          detail: {
            idTransaccion: transactionId,
            monto: amount,
          },
        });
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Error checking payment status:', error);
      return false;
    }
  }, [amount, onSuccess]);

  /**
   * Start polling for payment status (for QR payments)
   */
  const startStatusPolling = useCallback((transactionId: string) => {
    // Poll every 5 seconds for up to 15 minutes
    const maxAttempts = 180;
    let attempts = 0;

    pollingIntervalRef.current = setInterval(async () => {
      attempts++;
      
      if (attempts >= maxAttempts) {
        stopStatusPolling();
        setPaymentStatus('error');
        onError(new Error('Tiempo de espera agotado. El pago no fue completado.'));
        return;
      }

      const isCompleted = await checkPaymentStatus(transactionId);
      if (isCompleted) {
        stopStatusPolling();
      }
    }, 5000);
  }, [checkPaymentStatus, onError]);

  /**
   * Stop polling
   */
  const stopStatusPolling = useCallback(() => {
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }
  }, []);

  /**
   * Reset hook state
   */
  const reset = useCallback(() => {
    setIsLoading(false);
    setIsButtonReady(false);
    setQrData(null);
    setPaymentStatus('idle');
    transactionIdRef.current = null;
    stopStatusPolling();
  }, [stopStatusPolling]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopStatusPolling();
    };
  }, [stopStatusPolling]);

  return {
    // State
    isLoading,
    isButtonReady,
    qrData,
    paymentStatus,
    transactionId: transactionIdRef.current,
    
    // Actions
    initPayboxButton,
    generateQR,
    checkPaymentStatus,
    reset,
    stopStatusPolling,
  };
}

export default usePagoPlux;
