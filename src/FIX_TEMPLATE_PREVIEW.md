# Fix: Problema de Plantilla Incorrecta en Preview

## Problema Identificado
Cuando editabas la plantilla y guardabas los cambios, la vista previa NO mostraba los cambios realizados en el editor.

## Causas Raíz
El problema tenía TRES partes:

1. **Falta de identificación de plantilla**: No se estaba guardando información sobre QUÉ plantilla se estaba editando (templateType y templateName)
2. **Renderizado hardcodeado**: PreviewTemplate.tsx siempre mostraba `<ModernMinimalistEditable />` sin importar qué plantilla se había editado
3. **Cambios no se aplicaban**: El TemplateEditorContext cargaba desde localStorage, pero EditorToolbar guardaba en sessionStorage, causando que los cambios NO se vieran en el preview

## Solución Implementada

### 1. Actualización del TemplateEditorContext
✅ Agregados nuevos campos al contexto:
- `templateType`: string que identifica el tipo de plantilla (ej: 'professional-classic', 'modern-minimalist')
- `templateName`: string con el nombre legible de la plantilla (ej: 'Professional Classic')
- `setTemplateInfo()`: función para establecer estos valores

✅ El contexto ahora carga automáticamente la información de la plantilla desde sessionStorage al inicializar

### 2. Actualización del TemplateEditorPage
✅ Al montar el componente, ahora establece la información de la plantilla en el contexto usando `setTemplateInfo()`
✅ Esta información se guarda automáticamente en sessionStorage con las claves:
- `currentTemplateType`
- `currentTemplateName`
### 2. Actualización del TemplateEditorWrapper
✅ Ahora acepta `templateType` y `templateName` como props opcionales
✅ Incluye un componente interno `TemplateInfoSetter` que establece la información de la plantilla en el contexto
✅ Esta información se guarda automáticamente en sessionStorage con las claves:
- `currentTemplateType`
- `currentTemplateName`

### 3. Actualización del TemplateEditorPage
✅ Lee `templateType` y `templateName` desde location.state
✅ Pasa estas props al `TemplateEditorWrapper`
✅ Solución al error: Ya no intenta usar `useTemplateEditor()` fuera del Provider

### 4. Actualización del EditorToolbar
✅ Al hacer clic en "Guardar Cambios", ahora guarda:
- Los cambios de la plantilla (como antes)
- El tipo de plantilla (`previewTemplateType`)
- El nombre de la plantilla (`previewTemplateName`)

### 5. Actualización del PreviewTemplate
✅ Ahora lee desde sessionStorage:
- Los cambios guardados
- El tipo de plantilla
- El nombre de la plantilla

✅ Renderiza condicionalmente la plantilla correcta:
```tsx
{templateType === 'professional-classic' && <ProfessionalClassicTemplateEditableV2 />}
{templateType === 'modern-minimalist' && <ModernMinimalistEditable />}
```

✅ Muestra el nombre de la plantilla en el header: "Vista previa: {templateName}"

### 6. CRÍTICO: Actualización del TemplateEditorContext - Cargar desde sessionStorage
✅ El método `loadFromLocalStorage()` ahora:
1. **Primero** intenta cargar desde `sessionStorage.getItem('templateChanges')`
2. **Si no existe**, carga desde `localStorage.getItem('template-changes')` (fallback)
3. Esto permite que los cambios guardados en el editor se vean inmediatamente en el preview

✅ **ESTO ERA EL PROBLEMA PRINCIPAL**: Antes solo cargaba de localStorage, pero EditorToolbar guardaba en sessionStorage, causando que los cambios NO se aplicaran en la vista previa.

```typescript
// contexts/TemplateEditorContext.tsx - Línea 138-181
const loadFromLocalStorage = (): TemplateChanges => {
  try {
    // Primero intentar cargar desde sessionStorage (para preview)
    let saved = sessionStorage.getItem('templateChanges');
    
    // Si no hay en sessionStorage, cargar desde localStorage (persistente)
    if (!saved) {
      saved = localStorage.getItem('template-changes');
    }
    
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        texts: parsed.texts || {},
        images: parsed.images || {},
        // ... todos los demás campos
      };
    }
  } catch (error) {
    console.error('Error loading from localStorage:', error);
  }
  
  return { /* valores por defecto */ };
};
```
## Flujo Completo Corregido

1. **Usuario entra al editor** → TemplateEditorPage recibe `templateType` y `templateName` desde location.state
2. **Se establece en el contexto** → `setTemplateInfo()` guarda en estado y sessionStorage
3. **Usuario edita y guarda** → EditorToolbar guarda cambios + info de plantilla en sessionStorage
4. **Navegación a preview** → PreviewTemplate lee todo desde sessionStorage
5. **Renderizado correcto** → Se muestra la plantilla correcta con los cambios aplicados

## Claves de SessionStorage Utilizadas

### Durante la edición:
- `currentTemplateType`: Tipo de plantilla actual
- `currentTemplateName`: Nombre de plantilla actual

### Para preview:
- `templateChanges`: Objeto con todos los cambios realizados
- `previewTemplateType`: Tipo de plantilla para preview
- `previewTemplateName`: Nombre de plantilla para preview

**Nota**: El contexto usa fallback para leer cualquiera de las dos versiones (current* o preview*), garantizando que siempre encuentre la información correcta.

## Plantillas Soportadas Actualmente

1. **Professional Classic** (`professional-classic`)
   - Componente: `<ProfessionalClassicTemplateEditableV2 />`
   
2. **Modern Minimalist** (`modern-minimalist`)
   - Componente: `<ModernMinimalistEditable />`

## Próximos Pasos para Agregar Más Plantillas

Para agregar una nueva plantilla editable:

1. Crear el componente editable (ej: `NewTemplateEditable.tsx`)
2. Importarlo en `PreviewTemplate.tsx` y `TemplateEditorPage.tsx`
3. Agregar condición de renderizado:
```tsx
{templateType === 'new-template' && <NewTemplateEditable />}
```
4. Asegurarse de que el botón de navegación pase el templateType correcto en location.state

## Archivos Modificados

1. `/contexts/TemplateEditorContext.tsx` 
   - Agregado soporte para `templateType` y `templateName`
   - **CRÍTICO**: Modificado `loadFromLocalStorage()` para cargar primero de sessionStorage
   
2. `/components/editor/TemplateEditorWrapper.tsx` 
   - Recibe `templateType` y `templateName` como props
   - Componente interno `TemplateInfoSetter` establece info en contexto
   
3. `/components/dashboard/TemplateEditorPage.tsx` 
   - Lee `templateType` y `templateName` desde location.state
   - Pasa info al wrapper (sin usar hook fuera del Provider)
   
4. `/components/editor/EditorToolbar.tsx` 
   - Guarda cambios + info de plantilla en sessionStorage
   
5. `/pages/PreviewTemplate.tsx` 
   - Renderizado condicional basado en templateType
   - Lee cambios desde sessionStorage

6. `/BACKEND_TEMPLATE_SAVE.md` 
   - Nueva documentación sobre integración con backend

## Resultado
✅ Ahora cuando edites "Professional Basic" y guardes, verás exactamente esa plantilla con tus cambios
✅ Cuando edites "Modern Minimalist" y guardes, verás esa plantilla con tus cambios
✅ El sistema está preparado para soportar fácilmente más plantillas en el futuro

## Backend Integration (Importante!)

### ¿Cuándo Guardar en el Backend?

**ANTES de comprar** ❌ NO guardar en backend
- Solo usa `sessionStorage` (temporal)
- Usuario puede probar/editar sin compromiso
- Si cierra navegador, pierde cambios

**DESPUÉS de comprar** ✅ SÍ guardar en backend (Supabase)
- Guardar cuando el pago sea exitoso
- Incluir: `changes`, `templateType`, `templateName`, `userId`, `orderId`
- Usar para entregar proyecto final al cliente

Ver documentación completa en: `/BACKEND_TEMPLATE_SAVE.md`

### Endpoints Backend Sugeridos

```typescript
// POST /api/templates/purchase-save
// Body: {
//   orderId: string,
//   userId: string,
//   templateType: string,
//   templateName: string,
//   changes: TemplateChanges (objeto completo),
//   paymentMethod: 'stripe' | 'payphone',
//   amount: number
// }

// GET /api/templates/purchased/:orderId
// Response: {
//   templateType, templateName, changes, projectZipUrl
// }
```

## Testing Checklist

Para verificar que todo funciona:

- [ ] Abrir editor de "Professional Basic"
- [ ] Editar texto del hero
- [ ] Cambiar imagen principal
- [ ] Presionar "Guardar Cambios"
- [ ] Verificar que navega a `/preview-template`
- [ ] Verificar que muestra "Vista previa: Professional Basic"
- [ ] Verificar que los cambios de texto e imagen se ven aplicados
- [ ] Repetir con "Modern Minimalist"
- [ ] Verificar que NO muestra la plantilla incorrecta