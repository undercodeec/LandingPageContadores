# 💳 Guía de Integración de Pagos - LandingPage.ec

Esta guía documenta cómo integrar las pasarelas de pago (PagoPlux, PayPhone, Stripe) en el backend de LandingPage.ec.

## 📋 Tabla de Contenidos

1. [Resumen del Flujo](#resumen-del-flujo)
2. [Pasarelas Implementadas](#pasarelas-implementadas)
3. [Estructura del Frontend](#estructura-del-frontend)
4. [Integración Backend](#integración-backend)
5. [Variables de Entorno](#variables-de-entorno)
6. [Webhooks](#webhooks)
7. [Testing](#testing)

---

## 🔄 Resumen del Flujo

```
1. Usuario selecciona plan en Home → /dashboard/subscription?plan=PLAN_ID
2. Usuario revisa plan y click "Proceder al Pago" → /checkout?plan=PLAN_ID
3. Usuario llena formulario de facturación y selecciona método de pago
4. Frontend envía datos a backend → POST /api/payments/create
5. Backend crea payment intent con la pasarela seleccionada
6. Frontend redirige o procesa según la pasarela
7. Webhook confirma pago → Backend actualiza suscripción
8. Usuario es redirigido a /payment-success?plan=PLAN_ID
```

---

## 💰 Pasarelas Implementadas

### 1. **Stripe** (Tarjetas de Crédito/Débito)
- **País:** Global
- **Moneda:** USD, EUR
- **Comisión:** 2.9% + $0.30 USD por transacción
- **Documentación:** https://stripe.com/docs/api

### 2. **PayPhone** (Ecuador)
- **País:** Ecuador 🇪🇨
- **Moneda:** USD
- **Comisión:** 3.5%
- **Documentación:** https://payphone.app/docs

### 3. **PagoPlux** (Ecuador)
- **País:** Ecuador 🇪🇨
- **Moneda:** USD
- **Comisión:** 3.99%
- **Documentación:** https://www.pagoplux.com/documentacion

---

## 🎨 Estructura del Frontend

### Archivos Clave

```
/components/
  └── checkout/
      ├── CheckoutPage.tsx          # Página principal de checkout
      ├── PaymentSuccessPage.tsx    # Página de éxito
      └── PaymentCancelPage.tsx     # Página de cancelación

/components/dashboard/
  └── SubscriptionManagePage.tsx    # Gestión de suscripciones

/config/
  └── payment-gateways.ts           # Configuración de pasarelas

/services/
  └── paymentService.ts             # Servicio de API de pagos
```

### Flujo de Datos

```typescript
// 1. Plan seleccionado
interface SelectedPlan {
  id: 'landing-page' | 'email-corporativo' | 'paquete-completo';
  price: number;
  name: string;
}

// 2. Información de facturación
interface BillingInfo {
  fullName: string;
  email: string;
  phone: string;
  identificationType: 'cedula' | 'ruc' | 'passport';
  identificationNumber: string;
  address: string;
  city: string;
  country: string;
  businessName?: string;
}

// 3. Payment Intent
interface CreatePaymentIntent {
  planId: string;
  amount: number;
  currency: string;
  billingInfo: BillingInfo;
  paymentGateway: 'stripe' | 'payphone' | 'pagoplux';
  userId?: string;
  metadata?: Record<string, any>;
}
```

---

## 🔧 Integración Backend

### Endpoints Requeridos

#### 1. **POST /api/payments/create**

Crea un payment intent con la pasarela seleccionada.

```typescript
// Request
{
  planId: "landing-page",
  amount: 180,
  currency: "USD",
  billingInfo: { ... },
  paymentGateway: "stripe",
  userId: "user_123"
}

// Response
{
  success: true,
  paymentId: "pay_abc123",
  status: "pending",
  amount: 180,
  currency: "USD",
  gatewayData: {
    clientSecret: "pi_xxx_secret_yyy",  // Stripe
    paymentUrl: "https://...",           // PayPhone/PagoPlux
    transactionId: "txn_123"
  }
}
```

#### 2. **POST /api/payments/confirm**

Confirma el pago después de completar con la pasarela.

```typescript
// Request
{
  paymentId: "pay_abc123",
  gateway: "stripe"
}

// Response
{
  success: true,
  paymentId: "pay_abc123",
  status: "completed",
  amount: 180,
  currency: "USD"
}
```

#### 3. **GET /api/payments/status/:paymentId**

Obtiene el estado actual de un pago.

```typescript
// Response
{
  success: true,
  paymentId: "pay_abc123",
  status: "completed" | "pending" | "failed" | "canceled",
  amount: 180,
  currency: "USD"
}
```

---

## 🔐 Variables de Entorno

Crea un archivo `.env` en tu backend con las siguientes variables:

```bash
# ========================================
# STRIPE
# ========================================
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# ========================================
# PAYPHONE (Ecuador)
# ========================================
PAYPHONE_TOKEN=your_token_here
PAYPHONE_CLIENT_ID=your_client_id
PAYPHONE_STORE_ID=your_store_id
PAYPHONE_ENDPOINT=https://pay.payphonetodoesposible.com

# ========================================
# PAGOPLUX (Ecuador)
# ========================================
PAGOPLUX_CLIENT_APP_CODE=your_app_code
PAGOPLUX_CLIENT_APP_KEY=your_app_key
PAGOPLUX_ENDPOINT=https://api.pagoplux.com/v1

# ========================================
# GENERAL
# ========================================
FRONTEND_URL=http://localhost:5173
BACKEND_URL=http://localhost:3001
```

---

## 🎣 Webhooks

### URLs de Webhooks

```
Stripe:   https://tu-dominio.com/api/webhooks/stripe
PayPhone: https://tu-dominio.com/api/webhooks/payphone
PagoPlux: https://tu-dominio.com/api/webhooks/pagoplux
```

### Eventos a Manejar

#### Stripe
```typescript
// payment_intent.succeeded
{
  type: "payment_intent.succeeded",
  data: {
    object: {
      id: "pi_xxx",
      amount: 18000,  // en centavos
      currency: "usd",
      status: "succeeded",
      metadata: {
        planId: "landing-page",
        userId: "user_123"
      }
    }
  }
}
```

#### PayPhone
```typescript
// POST notification
{
  id: "transaction_id",
  statusCode: 3,  // 3 = Aprobado
  amount: 180.00,
  clientTransactionId: "pay_abc123"
}
```

#### PagoPlux
```typescript
// POST notification
{
  status: "APPROVED",
  transactionId: "txn_123",
  amount: 180.00,
  reference: "pay_abc123"
}
```

### Procesamiento de Webhooks

```typescript
// Pseudo-código para webhook handler
async function handleWebhook(gateway: string, payload: any) {
  // 1. Verificar firma del webhook
  if (!verifyWebhookSignature(gateway, payload)) {
    throw new Error('Invalid webhook signature');
  }
  
  // 2. Extraer información del pago
  const { paymentId, status } = parseWebhookPayload(gateway, payload);
  
  // 3. Actualizar pago en base de datos
  await updatePayment(paymentId, { status });
  
  // 4. Si pago exitoso, activar suscripción
  if (status === 'completed') {
    await activateSubscription(paymentId);
  }
  
  // 5. Enviar email de confirmación
  await sendConfirmationEmail(paymentId);
  
  return { received: true };
}
```

---

## 🧪 Testing

### Modo de Desarrollo

El frontend incluye una función `mockPayment()` para testing sin backend:

```typescript
// En CheckoutPage.tsx, cambiar:
await processPayment(paymentIntent);

// Por:
import { mockPayment } from '../services/paymentService';
await mockPayment(paymentIntent);
```

### Tarjetas de Prueba (Stripe)

```
Éxito:          4242 4242 4242 4242
Requiere 3DS:   4000 0027 6000 3184
Declinada:      4000 0000 0000 0002
Fondos insuf.:  4000 0000 0000 9995
```

### Webhooks en Local

Usa **ngrok** o **localtunnel** para exponer tu servidor local:

```bash
# Con ngrok
ngrok http 3001

# Configurar webhook URL en dashboard de la pasarela
https://abc123.ngrok.io/api/webhooks/stripe
```

---

## 📊 Tabla de Referencia Rápida

| Pasarela | País | Moneda | Comisión | Tipo | Webhook |
|----------|------|--------|----------|------|---------|
| Stripe | Global | USD/EUR | 2.9% + $0.30 | Directo | Sí |
| PayPhone | 🇪🇨 Ecuador | USD | 3.5% | Redirect | Sí |
| PagoPlux | 🇪🇨 Ecuador | USD | 3.99% | Redirect | Sí |

---

## 🚀 Próximos Pasos

1. **Backend Setup**
   - [ ] Configurar Node.js/Express o tu framework preferido
   - [ ] Instalar SDKs: `stripe`, `axios` (para PayPhone/PagoPlux)
   - [ ] Crear endpoints de API
   - [ ] Configurar webhooks

2. **Base de Datos**
   - [ ] Crear tabla `payments`
   - [ ] Crear tabla `subscriptions`
   - [ ] Relacionar con tabla `users`

3. **Email Notifications**
   - [ ] Configurar servicio de email (SendGrid, AWS SES)
   - [ ] Crear templates de confirmación
   - [ ] Enviar facturas en PDF

4. **Testing**
   - [ ] Probar cada pasarela en sandbox
   - [ ] Verificar webhooks
   - [ ] Probar flujos de error

5. **Production**
   - [ ] Cambiar a keys de producción
   - [ ] Configurar SSL
   - [ ] Monitoreo de errores (Sentry)
   - [ ] Analytics de conversión

---

## 📞 Soporte

**Contacto Técnico:**
- Email: dev@landingpage.ec
- Documentación: /docs

**Pasarelas de Pago:**
- Stripe: https://stripe.com/support
- PayPhone: soporte@payphone.app
- PagoPlux: soporte@pagoplux.com

---

## 📝 Notas Importantes

⚠️ **Seguridad:**
- NUNCA expongas claves secretas en el frontend
- Siempre valida datos en el backend
- Usa HTTPS en producción
- Implementa rate limiting en endpoints de pago

⚠️ **Ecuador:**
- IVA es 12%
- RUC requiere 13 dígitos
- Cédula requiere 10 dígitos
- PayPhone y PagoPlux son las pasarelas preferidas

⚠️ **Compliance:**
- Guarda logs de transacciones por 7 años
- Implementa PCI DSS si guardas datos de tarjetas
- Cumple con regulaciones de facturación electrónica de Ecuador

---

*Última actualización: Diciembre 2024*
*Versión: 1.0.0*
