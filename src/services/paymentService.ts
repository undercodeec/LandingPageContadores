/**
 * Payment Service
 * 
 * Este servicio maneja todas las llamadas API relacionadas con pagos
 * y la comunicación con las pasarelas de pago
 */

import { 
  CreatePaymentIntent, 
  PaymentResponse, 
  PaymentGateway,
  PAYMENT_API_ENDPOINTS 
} from '../config/payment-gateways';

/**
 * Base API URL - Update this with your backend URL
 */
const getApiBaseUrl = () => {
  // Try to get from environment variable, fallback to localhost for development
  if (typeof import.meta !== 'undefined' && import.meta.env) {
    return import.meta.env.VITE_API_URL || 'http://localhost:3001';
  }
  return 'http://localhost:3001';
};

const API_BASE_URL = getApiBaseUrl();

/**
 * Create a payment intent
 */
export async function createPaymentIntent(
  data: CreatePaymentIntent
): Promise<PaymentResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}${PAYMENT_API_ENDPOINTS.createPayment}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to create payment intent');
    }

    return await response.json();
  } catch (error) {
    console.error('Error creating payment intent:', error);
    throw error;
  }
}

/**
 * Confirm a payment
 */
export async function confirmPayment(
  paymentId: string,
  gateway: PaymentGateway
): Promise<PaymentResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}${PAYMENT_API_ENDPOINTS.confirmPayment}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ paymentId, gateway }),
    });

    if (!response.ok) {
      throw new Error('Failed to confirm payment');
    }

    return await response.json();
  } catch (error) {
    console.error('Error confirming payment:', error);
    throw error;
  }
}

/**
 * Get payment status
 */
export async function getPaymentStatus(
  paymentId: string
): Promise<PaymentResponse> {
  try {
    const endpoint = PAYMENT_API_ENDPOINTS.getPaymentStatus.replace(':paymentId', paymentId);
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to get payment status');
    }

    return await response.json();
  } catch (error) {
    console.error('Error getting payment status:', error);
    throw error;
  }
}

/**
 * Process Stripe Payment
 * This is a placeholder - in production, use @stripe/stripe-js
 */
export async function processStripePayment(
  paymentIntent: CreatePaymentIntent
): Promise<PaymentResponse> {
  // In production, this would:
  // 1. Load Stripe.js
  // 2. Create payment intent on backend
  // 3. Confirm card payment with Stripe Elements
  // 4. Return result
  
  console.log('Processing Stripe payment:', paymentIntent);
  
  // Simulated response
  return createPaymentIntent({
    ...paymentIntent,
    paymentGateway: 'stripe',
  });
}

/**
 * Process PayPhone Payment
 * Opens PayPhone payment modal/redirect
 */
export async function processPayPhonePayment(
  paymentIntent: CreatePaymentIntent
): Promise<PaymentResponse> {
  console.log('Processing PayPhone payment:', paymentIntent);
  
  // In production, this would:
  // 1. Create payment on backend
  // 2. Get PayPhone button URL
  // 3. Redirect user to PayPhone or open modal
  // 4. Handle callback
  
  return createPaymentIntent({
    ...paymentIntent,
    paymentGateway: 'payphone',
  });
}

/**
 * Process PagoPlux Payment
 * Redirects to PagoPlux payment page
 */
export async function processPagoPluxPayment(
  paymentIntent: CreatePaymentIntent
): Promise<PaymentResponse> {
  console.log('Processing PagoPlux payment:', paymentIntent);
  
  // In production, this would:
  // 1. Create payment on backend
  // 2. Get PagoPlux payment URL
  // 3. Redirect user to PagoPlux
  // 4. Handle callback/webhook
  
  return createPaymentIntent({
    ...paymentIntent,
    paymentGateway: 'pagoplux',
  });
}

/**
 * Main payment processor - routes to correct gateway
 */
export async function processPayment(
  paymentIntent: CreatePaymentIntent
): Promise<PaymentResponse> {
  switch (paymentIntent.paymentGateway) {
    case 'stripe':
      return processStripePayment(paymentIntent);
    
    case 'payphone':
      return processPayPhonePayment(paymentIntent);
    
    case 'pagoplux':
      return processPagoPluxPayment(paymentIntent);
    
    default:
      throw new Error(`Unsupported payment gateway: ${paymentIntent.paymentGateway}`);
  }
}

/**
 * Validate billing information
 */
export function validateBillingInfo(billingInfo: CreatePaymentIntent['billingInfo']): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  // Required fields
  if (!billingInfo.fullName?.trim()) {
    errors.fullName = 'Nombre completo es requerido';
  }

  if (!billingInfo.email?.trim()) {
    errors.email = 'Email es requerido';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(billingInfo.email)) {
    errors.email = 'Email inválido';
  }

  if (!billingInfo.phone?.trim()) {
    errors.phone = 'Teléfono es requerido';
  }

  if (!billingInfo.identificationNumber?.trim()) {
    errors.identificationNumber = 'Número de identificación es requerido';
  }

  if (!billingInfo.address?.trim()) {
    errors.address = 'Dirección es requerida';
  }

  if (!billingInfo.city?.trim()) {
    errors.city = 'Ciudad es requerida';
  }

  // RUC specific validation
  if (billingInfo.identificationType === 'ruc' && !billingInfo.businessName?.trim()) {
    errors.businessName = 'Razón social es requerida para RUC';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Format identification number based on type
 */
export function formatIdentificationNumber(
  type: 'cedula' | 'ruc' | 'passport',
  value: string
): string {
  // Remove all non-numeric characters
  const cleaned = value.replace(/\D/g, '');

  switch (type) {
    case 'cedula':
      // Format: 1234567890 (10 digits)
      return cleaned.slice(0, 10);
    
    case 'ruc':
      // Format: 1234567890001 (13 digits)
      return cleaned.slice(0, 13);
    
    case 'passport':
      // Keep as is (alphanumeric)
      return value.toUpperCase().slice(0, 20);
    
    default:
      return cleaned;
  }
}

/**
 * Mock payment for development
 * Remove this in production!
 */
export async function mockPayment(
  paymentIntent: CreatePaymentIntent
): Promise<PaymentResponse> {
  console.log('🔧 DEV MODE: Mock payment processing', paymentIntent);
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Simulate 90% success rate
  const success = Math.random() > 0.1;
  
  if (success) {
    return {
      success: true,
      paymentId: `mock_${Date.now()}`,
      status: 'completed',
      amount: paymentIntent.amount,
      currency: paymentIntent.currency,
      gatewayData: {
        transactionId: `txn_${Date.now()}`,
      },
    };
  } else {
    return {
      success: false,
      paymentId: `mock_${Date.now()}`,
      status: 'failed',
      amount: paymentIntent.amount,
      currency: paymentIntent.currency,
      error: {
        code: 'MOCK_ERROR',
        message: 'Simulated payment failure for testing',
      },
    };
  }
}

export default {
  createPaymentIntent,
  confirmPayment,
  getPaymentStatus,
  processPayment,
  validateBillingInfo,
  formatIdentificationNumber,
  mockPayment,
};