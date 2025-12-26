/**
 * Payment Gateway Configuration
 * 
 * Este archivo contiene la configuración para las diferentes pasarelas de pago
 * que serán integradas en el backend (PagoPlux, PayPhone, Stripe)
 */

export type PaymentGateway = 'stripe' | 'payphone' | 'pagoplux';

export interface PaymentConfig {
  gateway: PaymentGateway;
  enabled: boolean;
  displayName: string;
  logo?: string;
  description: string;
  supportedCountries: string[];
  supportedCurrencies: string[];
  fees: {
    percentage: number;
    fixed: number;
  };
}

/**
 * Payment Gateway Configurations
 */
export const PAYMENT_GATEWAYS: Record<PaymentGateway, PaymentConfig> = {
  stripe: {
    gateway: 'stripe',
    enabled: true,
    displayName: 'Tarjeta de Crédito/Débito',
    description: 'Visa, Mastercard, American Express',
    supportedCountries: ['US', 'EC', 'CO', 'MX', 'Global'],
    supportedCurrencies: ['USD', 'EUR'],
    fees: {
      percentage: 2.9,
      fixed: 0.30,
    },
  },
  
  payphone: {
    gateway: 'payphone',
    enabled: true,
    displayName: 'PayPhone',
    description: 'Pago por botón de PayPhone (Ecuador)',
    supportedCountries: ['EC'],
    supportedCurrencies: ['USD'],
    fees: {
      percentage: 3.5,
      fixed: 0,
    },
  },
  
  pagoplux: {
    gateway: 'pagoplux',
    enabled: true,
    displayName: 'PagoPlux',
    description: 'Pasarela de pagos Ecuador',
    supportedCountries: ['EC'],
    supportedCurrencies: ['USD'],
    fees: {
      percentage: 3.99,
      fixed: 0,
    },
  },
};

/**
 * Backend API Endpoints (to be implemented)
 */
export const PAYMENT_API_ENDPOINTS = {
  // Create payment intent
  createPayment: '/api/payments/create',
  
  // Confirm payment
  confirmPayment: '/api/payments/confirm',
  
  // Get payment status
  getPaymentStatus: '/api/payments/status/:paymentId',
  
  // Webhook endpoints for each gateway
  webhooks: {
    stripe: '/api/webhooks/stripe',
    payphone: '/api/webhooks/payphone',
    pagoplux: '/api/webhooks/pagoplux',
  },
};

/**
 * Payment Intent Data Structure
 * This is what will be sent to the backend to create a payment
 */
export interface CreatePaymentIntent {
  // Plan information
  planId: string;
  amount: number;
  currency: string;
  
  // Billing information
  billingInfo: {
    fullName: string;
    email: string;
    phone: string;
    identificationType: 'cedula' | 'ruc' | 'passport';
    identificationNumber: string;
    address: string;
    city: string;
    country: string;
    businessName?: string;
  };
  
  // Payment method
  paymentGateway: PaymentGateway;
  
  // User information
  userId?: string;
  
  // Metadata
  metadata?: Record<string, any>;
}

/**
 * Payment Response Data Structure
 */
export interface PaymentResponse {
  success: boolean;
  paymentId: string;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'canceled';
  amount: number;
  currency: string;
  
  // Gateway specific data
  gatewayData?: {
    transactionId?: string;
    paymentUrl?: string; // For redirect-based payments
    clientSecret?: string; // For Stripe
  };
  
  // Error information
  error?: {
    code: string;
    message: string;
  };
}

/**
 * Webhook Event Data Structure
 */
export interface WebhookEvent {
  gateway: PaymentGateway;
  eventType: string;
  paymentId: string;
  status: PaymentResponse['status'];
  timestamp: string;
  data: Record<string, any>;
}

/**
 * Helper function to calculate total with tax
 */
export function calculateTotal(subtotal: number, taxRate: number = 0.12): {
  subtotal: number;
  tax: number;
  total: number;
} {
  const tax = subtotal * taxRate;
  const total = subtotal + tax;
  
  return {
    subtotal: Number(subtotal.toFixed(2)),
    tax: Number(tax.toFixed(2)),
    total: Number(total.toFixed(2)),
  };
}

/**
 * Helper function to format price
 */
export function formatPrice(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('es-EC', {
    style: 'currency',
    currency: currency,
  }).format(amount);
}

/**
 * Environment Variables (to be set in backend .env)
 * 
 * STRIPE_PUBLISHABLE_KEY=pk_test_...
 * STRIPE_SECRET_KEY=sk_test_...
 * STRIPE_WEBHOOK_SECRET=whsec_...
 * 
 * PAYPHONE_TOKEN=...
 * PAYPHONE_CLIENT_ID=...
 * PAYPHONE_STORE_ID=...
 * 
 * PAGOPLUX_CLIENT_APP_CODE=...
 * PAGOPLUX_CLIENT_APP_KEY=...
 * PAGOPLUX_ENDPOINT=https://api.pagoplux.com/v1
 */

export default PAYMENT_GATEWAYS;
