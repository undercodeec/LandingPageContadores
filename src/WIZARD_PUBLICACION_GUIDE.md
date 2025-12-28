# ⚠️ OBSOLETO - Guía del Wizard de Publicación con Asistente IA

## ⚠️ ESTE ARCHIVO ESTÁ OBSOLETO

**Este wizard modal ya no se utiliza.** El flujo fue rediseñado para mostrar las tarjetas de planes directamente dentro del ChatWidget.

**👉 Ver la nueva guía:** `/ASISTENTE_IA_PLANES_GUIDE.md`

---

## 📋 Descripción General (OBSOLETA)

El **Wizard de Publicación** era un flujo paso a paso asistido por IA que guiaba al usuario desde la selección de un plan hasta la publicación exitosa de su sitio web. El sistema integraba:

- ✅ **Modal Wizard** con pasos visuales claros
- ✅ **Asistente IA (ChatWidget)** que acompañaba en todo momento
- ✅ **Integración de pagos** (PagoPlux y Transferencia Bancaria)
- ✅ **Experiencia fluida** desde inicio hasta publicación

---

## 🎯 Flujo Completo (OBSOLETO)

### 1️⃣ **Usuario hace clic en "Publicar Sitio Web"**

**Archivo:** `/pages/PublishConfig.tsx`

```typescript
const handlePublish = async () => {
  // Verificar si el usuario tiene un plan activo
  if (!userHasPlan) {
    // Abrir el wizard modal si no tiene plan
    setIsWizardOpen(true);
    return;
  }
  
  // Si tiene plan, publicar directamente...
}
```

**Qué sucede:**
- Se verifica si el usuario tiene un plan activo
- Si NO tiene plan → Abre el `PublishWizardModal`
- Si SÍ tiene plan ��� Publica directamente

---

### 2️⃣ **Se abre el Modal Wizard + Asistente IA**

**Archivo:** `/components/PublishWizardModal.tsx`

Cuando el modal se abre, dispara automáticamente el ChatWidget:

```typescript
useEffect(() => {
  if (isOpen && !userHasPlan) {
    // Abrir ChatWidget con mensaje contextual
    setTimeout(() => {
      openChatWithMessage('¡Tu sitio se ve genial! Para publicarlo...');
    }, 500);
  }
}, [isOpen, userHasPlan]);
```

**Resultado:**
- ✅ Modal wizard visible
- ✅ ChatWidget se abre automáticamente
- ✅ IA muestra mensaje amigable de bienvenida

---

## 🔄 Pasos del Wizard (OBSOLETO)

### **PASO 1: Selección de Plan**

**Vista:** Tarjetas de los 3 planes disponibles

**Planes disponibles:**
1. **Landing Page Profesional** - $180 USD
2. **Email Profesional** - $39 USD/año
3. **Paquete Completo** - $200 USD

**Mensaje IA:**
> "¡Tu sitio se ve genial! Para publicarlo, elige el plan que mejor se adapte a ti 🚀"

**Acción del usuario:** Selecciona un plan

**Código relevante:**
```typescript
const handlePlanSelect = (planId: string) => {
  setSelectedPlan(planId);
  setCurrentStep('select-payment');
  
  const plan = PLANS[planId];
  openChatWithMessage(`¡Perfecto! Has elegido ${plan.name}. Ahora, ¿cómo deseas realizar tu inversión...?`);
}
```

---

### **PASO 2: Selección de Método de Pago**

**Vista:** Dos opciones de pago

1. **💳 Tarjeta de Crédito/Débito**
   - Logos Visa/Mastercard
   - Pago inmediato y seguro
   
2. **🏦 Transferencia Bancaria**
   - Validación en 10-30 minutos

**Mensaje IA:**
> "¡Perfecto! Has elegido [Plan]. Ahora, ¿cómo deseas realizar tu inversión de $XXX? 💳🏦"

**Acción del usuario:** Selecciona método de pago

**Código relevante:**
```typescript
const handlePaymentMethodSelect = (method: PaymentMethod) => {
  if (method === 'transfer') {
    setCurrentStep('transfer-upload');
    openChatWithMessage('¡Genial! Para completar tu pago por transferencia...');
  } else {
    setCurrentStep('card-payment');
    openChatWithMessage('Perfecto, ahora procesaremos tu pago de forma segura...');
  }
}
```

---

### **PASO 3A: Flujo Transferencia Bancaria**

**Vista:** 
- **Datos bancarios** mostrados claramente
- **Zona de upload** para comprobante (drag & drop)

**Datos Bancarios mostrados:**
```typescript
const BANK_DATA = {
  bank: 'Banco Pichincha',
  accountType: 'Cuenta Corriente',
  accountNumber: '2100123456',
  accountHolder: 'LandingPage.ec S.A.',
  ruc: '1792345678001',
};
```

**Mensaje IA:**
> "¡Genial! Para completar tu pago por transferencia, necesito que subas el comprobante de pago. Te muestro los datos bancarios 📄"

**Zona de Upload:**
- ✅ Drag & drop
- ✅ Click para seleccionar
- ✅ Acepta: JPG, PNG, PDF
- ✅ Preview del archivo

**Botón:** "Enviar Comprobante"

**Al enviar:**
```typescript
const handleSubmitTransfer = async () => {
  // Simular envío
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  openChatWithMessage('¡Recibido! Estamos verificando tu pago. En 10-30 minutos...');
  setCurrentStep('success-transfer');
}
```

---

### **PASO 3B: Flujo Tarjeta (PagoPlux)**

**Vista:**
- Contenedor con ID `ButtonPaybox` (requerido por PagoPlux)
- Placeholder visual
- Botón demo para simular pago

**Mensaje IA:**
> "Perfecto, ahora procesaremos tu pago de forma segura con PagoPlux. Solo toma unos segundos 🔒✨"

**Durante el pago:**
> "Procesando tu pago de forma segura... ⏳"

**Código relevante:**
```typescript
// Contenedor ButtonPaybox obligatorio para PagoPlux
<div id="ButtonPaybox" className="min-h-[60px]">
  {/* El botón de PagoPlux se inyectará aquí */}
</div>

// Botón demo
const handleCardPayment = async () => {
  setIsProcessing(true);
  openChatWithMessage('Procesando tu pago de forma segura... ⏳');
  
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  setCurrentStep('success-card');
  openChatWithMessage(`¡Pago exitoso! 🎉 Tu sitio estará en línea...`);
}
```

---

### **PASO 4A: Pantalla de Éxito - Transferencia**

**Vista:**
- ✅ Icono de check animado (amarillo/naranja)
- Mensaje de confirmación
- Tiempo estimado: 10-30 minutos

**Mensaje IA:**
> "¡Recibido! Estamos verificando tu pago. En 10-30 minutos te contactaremos para confirmar la publicación de tu sitio 📞"

**Información mostrada:**
- ✅ Comprobante recibido
- 📧 Recibirás un email con la confirmación

**Botón:** "Entendido"

---

### **PASO 4B: Pantalla de Éxito - Tarjeta**

**Vista:**
- ✅ Icono de check animado (verde)
- URL del sitio publicado
- Accesos enviados por email

**Mensaje IA:**
> "¡Pago exitoso! 🎉 Tu sitio estará en línea en unos minutos. Puedes visitarlo en: [URL]. Te hemos enviado los accesos de hosting a tu correo 📧"

**Información mostrada:**
```typescript
<div className="bg-gradient-to-br from-teal-50 to-cyan-50 border-2 border-teal-300 rounded-xl p-4">
  <Globe className="w-5 h-5 text-teal-600" />
  <a href={`https://${generatedUrl}`} target="_blank">
    {generatedUrl}
    <ExternalLink className="w-4 h-4" />
  </a>
</div>
```

**Información adicional:**
- 📧 Accesos de hosting enviados al correo
- 🌐 Link clickeable al sitio

**Botón:** "¡Genial, gracias!"

---

## 🤖 Integración con ChatWidget

### **Cómo funciona**

El `PublishWizardModal` utiliza el contexto `ChatWidgetContext` para abrir el chat automáticamente:

```typescript
import { useChatWidget } from '../contexts/ChatWidgetContext';

const { openChatWithMessage } = useChatWidget();

// Cuando cambia de paso:
openChatWithMessage('Mensaje contextual para este paso');
```

### **Mensajes del Asistente IA por Paso**

| Paso | Mensaje IA |
|------|-----------|
| **Inicio** | "¡Tu sitio se ve genial! Para publicarlo, necesitas elegir el plan..." |
| **Plan seleccionado** | "¡Perfecto! Has elegido [Plan]. Ahora, ¿cómo deseas realizar tu inversión...?" |
| **Método: Transferencia** | "¡Genial! Para completar tu pago por transferencia, necesito que subas..." |
| **Método: Tarjeta** | "Perfecto, ahora procesaremos tu pago de forma segura con PagoPlux..." |
| **Procesando tarjeta** | "Procesando tu pago de forma segura... ⏳" |
| **Éxito Transferencia** | "¡Recibido! Estamos verificando tu pago. En 10-30 minutos..." |
| **Éxito Tarjeta** | "¡Pago exitoso! 🎉 Tu sitio estará en línea en unos minutos. Puedes visitarlo en: [URL]..." |

---

## 🎨 Diseño y UX

### **Paleta de Colores**

✅ **Respeta la identidad visual de LandingPage.ec:**

- **Teal Principal:** `#218089`
- **Slate Oscuro:** `#134252`
- **Accent Rojo:** `#ff5459`
- **Gradientes:** `from-teal-600 to-cyan-600`

### **Componentes UI**

**Tarjetas de Plan:**
```typescript
<motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  className="border-2 border-gray-200 hover:border-teal-500 hover:shadow-lg transition-all"
>
  {/* Contenido */}
</motion.button>
```

**Zona de Upload:**
```typescript
<div
  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
  onDrop={handleDrop}
  className={isDragging ? 'border-teal-500 bg-teal-50' : 'border-gray-300 bg-gray-50'}
>
  {/* Upload UI */}
</div>
```

**Animaciones con Motion:**
```typescript
<motion.div
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  transition={{ type: 'spring', duration: 0.6 }}
>
  <Check className="w-12 h-12 text-white" />
</motion.div>
```

---

## 🔧 Integración Backend (TODO)

### **Verificar Plan Activo**

```typescript
// En PublishConfig.tsx
useEffect(() => {
  const checkUserPlan = async () => {
    const response = await fetch('/api/user/subscription');
    const data = await response.json();
    setUserHasPlan(data.hasActivePlan);
  };
  checkUserPlan();
}, [user]);
```

### **Procesar Pago con Tarjeta**

```typescript
// Integración real con PagoPlux
const handleCardPayment = async () => {
  setIsProcessing(true);
  
  try {
    const response = await fetch('/api/payments/create', {
      method: 'POST',
      body: JSON.stringify({
        planId: selectedPlan,
        amount: PLANS[selectedPlan].price,
        gateway: 'pagoplux'
      })
    });
    
    const data = await response.json();
    
    if (data.success) {
      setGeneratedUrl(data.siteUrl);
      setCurrentStep('success-card');
    }
  } catch (error) {
    // Manejar error
  }
};
```

### **Procesar Transferencia**

```typescript
// Upload voucher al servidor
const handleSubmitTransfer = async () => {
  if (!voucherFile) return;
  
  const formData = new FormData();
  formData.append('voucher', voucherFile);
  formData.append('planId', selectedPlan);
  formData.append('amount', PLANS[selectedPlan].price);
  
  const response = await fetch('/api/payments/transfer', {
    method: 'POST',
    body: formData
  });
  
  const data = await response.json();
  
  if (data.success) {
    setCurrentStep('success-transfer');
  }
};
```

---

## 📁 Archivos Modificados/Creados

### **Creados:**
1. `/components/PublishWizardModal.tsx` - Modal wizard completo
2. `/WIZARD_PUBLICACION_GUIDE.md` - Esta guía

### **Modificados:**
1. `/pages/PublishConfig.tsx` - Integración del wizard

---

## 🚀 Próximos Pasos

### **Integración Backend:**
- [ ] Conectar verificación de plan activo
- [ ] Integrar PagoPlux real en `ButtonPaybox`
- [ ] Implementar upload de voucher al servidor
- [ ] Configurar webhooks de confirmación de pago

### **Mejoras UX:**
- [ ] Agregar más animaciones de transición
- [ ] Implementar validación de archivos más robusta
- [ ] Agregar progress bar visual del wizard
- [ ] Guardar estado del wizard en sessionStorage

### **Testing:**
- [ ] Probar flujo completo de transferencia
- [ ] Probar flujo completo de tarjeta
- [ ] Verificar responsividad en móviles
- [ ] Testing de integración con ChatWidget

---

## 💡 Notas Técnicas

### **Estado del Wizard**

El wizard mantiene su propio estado interno:

```typescript
const [currentStep, setCurrentStep] = useState<Step>('select-plan');
const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod | null>(null);
const [voucherFile, setVoucherFile] = useState<File | null>(null);
const [generatedUrl, setGeneratedUrl] = useState<string>('');
```

### **Reset del Wizard**

Cuando se abre el modal, el wizard se resetea automáticamente:

```typescript
useEffect(() => {
  if (isOpen && !userHasPlan) {
    setCurrentStep('select-plan');
    setSelectedPlan(null);
    setSelectedPaymentMethod(null);
    setVoucherFile(null);
    setVoucherPreview(null);
  }
}, [isOpen, userHasPlan]);
```

### **Callback de Éxito**

Cuando el pago se completa, se notifica al componente padre:

```typescript
// En PublishWizardModal
const handleClose = () => {
  if (currentStep === 'success-card' || currentStep === 'success-transfer') {
    onPublishSuccess?.();
  }
  onClose();
};

// En PublishConfig
const handleWizardSuccess = () => {
  setUserHasPlan(true);
  setIsWizardOpen(false);
  setPublishSuccess(true);
};
```

---

## 🎉 Resultado Final

El usuario experimenta un flujo **completamente guiado** donde:

1. ✅ El **Asistente IA** lo acompaña en cada paso
2. ✅ Las **transiciones** son suaves y profesionales
3. ✅ Los **mensajes** son contextuales y amigables
4. ✅ El **diseño** es limpio, moderno y confiable
5. ✅ El **proceso** es claro: Plan → Pago → Publicación

**Todo esto sin necesidad de soporte humano, gracias a la asistencia IA inteligente.** 🚀