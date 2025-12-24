# Backend: Guardar Cambios de Plantillas

## ¿Cuándo se Debe Guardar en el Backend? 🤔

### ANTES de Comprar (Modo Prueba/Edición)
**❌ NO se guarda en backend**
- Los cambios se guardan SOLO en `sessionStorage` (temporal)
- El usuario puede editar, ver preview, pero NO es persistente
- Si cierra el navegador, pierde los cambios
- Es solo para "probar antes de comprar"

### DESPUÉS de Comprar
**✅ SÍ se guarda en backend (Supabase)**
- Cuando el usuario compra la plantilla, guardas en la base de datos:
  - Todos los cambios que hizo (`changes` object)
  - El tipo de plantilla (`templateType`)
  - El nombre de plantilla (`templateName`)
  - Info del usuario y orden de compra
  
- Cuando entregues el proyecto final:
  - Cargas esos cambios desde la base de datos
  - Generas el HTML final con los cambios aplicados
  - Envías el proyecto completo al cliente

## Flujo Completo Recomendado

### 1️⃣ Usuario Explora Plantillas (Sin Autenticación)
```
Landing Page → Ver Plantillas → Click "Editar Plantilla"
```

### 2️⃣ Usuario Edita Plantilla (Modo Preview - SessionStorage)
```
Editor de Plantilla (sessionStorage) ←→ Vista Previa
- Textos, imágenes, colores, etc.
- TODO se guarda en sessionStorage
- Puede navegar entre editor y preview sin perder cambios
```

### 3️⃣ Usuario Decide Comprar
```
Preview → Click "Comprar" → Checkout (Stripe/PayPhone)
```

### 4️⃣ Pago Exitoso - GUARDAR EN BACKEND
```javascript
// Webhook de Stripe/PayPhone recibe confirmación de pago
async function handlePaymentSuccess(paymentData) {
  // 1. Leer cambios de sessionStorage
  const templateChanges = sessionStorage.getItem('templateChanges');
  const templateType = sessionStorage.getItem('previewTemplateType');
  const templateName = sessionStorage.getItem('previewTemplateName');
  
  // 2. Guardar en Supabase
  const { data, error } = await supabase
    .from('purchased_templates')
    .insert({
      user_id: currentUser.id,
      order_id: paymentData.orderId,
      template_type: templateType,
      template_name: templateName,
      template_changes: JSON.parse(templateChanges), // Objeto completo
      purchase_date: new Date().toISOString(),
      status: 'pending_delivery'
    });
    
  // 3. Limpiar sessionStorage
  sessionStorage.clear();
  
  // 4. Redirigir a página de confirmación
  navigate('/purchase-success', { 
    state: { orderId: data.id } 
  });
}
```

### 5️⃣ Entrega del Proyecto Final
```javascript
// Cuando vas a entregar el proyecto al cliente
async function generateFinalProject(orderId) {
  // 1. Cargar cambios desde Supabase
  const { data } = await supabase
    .from('purchased_templates')
    .select('*')
    .eq('order_id', orderId)
    .single();
    
  // 2. Aplicar cambios a la plantilla base
  const finalHTML = applyChangesToTemplate(
    data.template_type, 
    data.template_changes
  );
  
  // 3. Generar archivos del proyecto
  const projectFiles = {
    'index.html': finalHTML,
    'styles.css': generateCSS(data.template_changes),
    'images/': extractImages(data.template_changes),
    // ... más archivos
  };
  
  // 4. Crear ZIP y enviar al cliente
  const zipFile = await createZip(projectFiles);
  await sendToClient(data.user_id, zipFile);
  
  // 5. Actualizar status en DB
  await supabase
    .from('purchased_templates')
    .update({ status: 'delivered' })
    .eq('order_id', orderId);
}
```

## Schema Sugerido para Supabase

```sql
-- Tabla: purchased_templates
CREATE TABLE purchased_templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  order_id TEXT NOT NULL UNIQUE,
  
  -- Info de la plantilla
  template_type TEXT NOT NULL, -- 'professional-classic', 'modern-minimalist', etc.
  template_name TEXT NOT NULL, -- 'Professional Classic', etc.
  
  -- Cambios del usuario (JSON completo)
  template_changes JSONB NOT NULL,
  
  -- Metadata
  purchase_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  delivery_date TIMESTAMP WITH TIME ZONE,
  status TEXT DEFAULT 'pending_delivery', -- 'pending_delivery', 'delivered', 'cancelled'
  
  -- Info de pago
  payment_method TEXT, -- 'stripe', 'payphone'
  payment_amount DECIMAL(10, 2),
  payment_currency TEXT DEFAULT 'USD',
  
  -- Archivos generados
  project_zip_url TEXT, -- URL del ZIP final en storage
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices
CREATE INDEX idx_purchased_templates_user_id ON purchased_templates(user_id);
CREATE INDEX idx_purchased_templates_order_id ON purchased_templates(order_id);
CREATE INDEX idx_purchased_templates_status ON purchased_templates(status);
```

## Estructura del JSON `template_changes`

```json
{
  "texts": {
    "hero-title": "Mi Nueva Empresa",
    "hero-subtitle": "Soluciones personalizadas"
  },
  "images": {
    "hero-image": {
      "url": "https://...",
      "file": null
    }
  },
  "imageSizes": {
    "hero-image": {
      "width": 500,
      "height": 300
    }
  },
  "colors": {
    "primary-button": "#ff5459"
  },
  "textStyles": {
    "hero-title": {
      "fontSize": "48px",
      "color": "#134252",
      "fontWeight": "bold"
    }
  },
  "buttonActions": {
    "contact-button": {
      "type": "whatsapp",
      "whatsappNumber": "+593987654321",
      "whatsappMessage": "Hola, quiero información"
    }
  },
  "widgets": [
    {
      "id": "widget-123",
      "type": "text",
      "content": "Nuevo texto agregado",
      "insertAfter": "hero-section"
    }
  ],
  "sections": [],
  "customServices": [
    {
      "id": "service-456",
      "name": "Servicio Nuevo",
      "description": "Descripción del servicio",
      "imageUrl": "https://...",
      "items": ["Item 1", "Item 2"]
    }
  ],
  "serviceImages": {},
  "serviceImageSizes": {},
  "deletedSections": ["pricing-section"],
  "deletedElements": ["old-button-1"],
  "sectionOrder": ["hero", "services", "about", "contact"]
}
```

## Código Actual (Frontend) - EditorToolbar.tsx

```typescript
// Línea 217-224 en EditorToolbar.tsx
onClick={() => {
  saveChanges();
  // Guardar cambios Y información de plantilla en sessionStorage para acceso en preview
  sessionStorage.setItem('templateChanges', JSON.stringify(changes));
  sessionStorage.setItem('previewTemplateType', templateType);
  sessionStorage.setItem('previewTemplateName', templateName);
  // Navegar a la página de preview después de guardar
  navigate('/preview-template');
}}
```

## Integración con N8N para Generación Automática

Cuando el usuario compre, puedes usar N8N para automatizar:

1. **Webhook recibe pago exitoso** → Guarda en Supabase
2. **Trigger en Supabase** → Activa workflow N8N
3. **N8N carga plantilla base** → Aplica cambios del JSON
4. **N8N genera proyecto** → HTML, CSS, JS, imágenes
5. **N8N sube a Storage** → Crea ZIP
6. **N8N envía email** → Notifica al cliente con link de descarga

## Resumen

| Momento | Storage | Permanencia | Propósito |
|---------|---------|-------------|-----------|
| **Explorando/Editando** | sessionStorage | Temporal (mientras navega) | Preview antes de comprar |
| **Post-Compra** | Supabase | Permanente | Entregar proyecto final |
| **Proyecto Final** | Storage (ZIP) | Permanente | Descarga del cliente |

✅ **IMPORTANTE**: 
- sessionStorage = TEMPORAL (solo para preview)
- Supabase = PERMANENTE (después de pagar)
- El backend SOLO se usa después del pago exitoso
