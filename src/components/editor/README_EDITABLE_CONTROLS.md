# Guía de Componentes Editables con Controles

## 🎯 Componentes Disponibles

### 1. `EditableTextWithControls`
Componente de texto editable con botones de eliminar y agregar widgets.

**Uso:**
```tsx
import { EditableTextWithControls } from '../../editor/EditableTextWithControls';

<EditableTextWithControls
  id="unique-text-id"
  defaultContent="Tu texto aquí"
  className="text-lg font-bold"
  tag="h1"
  onAddWidget={(type, afterId) => {
    // Manejar inserción de widget
    console.log(`Agregar widget de tipo ${type} después de ${afterId}`);
  }}
/>
```

**Props:**
- `id`: ID único para el elemento (requerido)
- `defaultContent`: Contenido por defecto (requerido)
- `className`: Clases CSS opcionales
- `tag`: Etiqueta HTML ('h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div' | 'a')
- `href`: URL si es un enlace (tag='a')
- `onAddWidget`: Callback cuando se agrega un widget

### 2. `EditableButtonWithControls`
Componente de botón editable con controles de eliminar y agregar widgets.

**Uso:**
```tsx
import { EditableButtonWithControls } from '../../editor/EditableButtonWithControls';
import { EditableText } from '../../editor/EditableText';

<EditableButtonWithControls
  id="cta-button"
  defaultColor="#218089"
  defaultBorderRadius="8px"
  defaultAction={{
    type: 'whatsapp',
    whatsappNumber: '593999999999',
    whatsappMessage: 'Hola!'
  }}
  className="px-6 py-3 text-white"
  onAddWidget={(type, afterId) => {
    // Manejar inserción de widget
  }}
>
  <EditableText
    id="button-text"
    defaultContent="Click aquí"
    tag="span"
  />
</EditableButtonWithControls>
```

### 3. `EditableImageWithControls`
Componente de imagen editable con controles de eliminar y agregar widgets.

**Uso:**
```tsx
import { EditableImageWithControls } from '../../editor/EditableImageWithControls';

<EditableImageWithControls
  id="hero-image"
  defaultUrl="https://example.com/image.jpg"
  alt="Descripción de la imagen"
  className="w-full h-64 object-cover"
  onAddWidget={(type, afterId) => {
    // Manejar inserción de widget
  }}
/>
```

## 🎨 Funcionalidades en Modo Edición

### Barra de Herramientas (aparece al hacer hover)

Cuando el usuario pasa el mouse sobre un elemento editable en modo edición, aparece una barra flotante arriba del elemento con:

1. **Botón "Agregar" (+)**: 
   - Despliega menú con opciones: Texto, Imagen, Video
   - Permite insertar nuevos widgets después del elemento actual

2. **Botón "Eliminar" (🗑️)**:
   - Elimina el elemento actual
   - Requiere confirmación (Sí/No)
   - El elemento eliminado no se muestra en vista previa

### Borde Visual

- Borde azul punteado aparece al hacer hover sobre elementos editables
- Indica que el elemento puede ser editado

## 🔄 Sistema de Eliminación

### Elementos Eliminados
- Se almacenan en `changes.deletedElements[]` en el contexto
- No se muestran cuando `isElementDeleted(id)` retorna `true`
- Se pueden restaurar con el botón "Resetear" del toolbar

### Secciones Eliminadas
- Se almacenan en `changes.deletedSections[]` en el contexto
- Muestran un placeholder con botón "Restaurar sección" en modo edición
- No se muestran en vista previa

## 📊 Contador en Toolbar

El toolbar muestra:
- Textos modificados
- Imágenes modificadas
- Widgets agregados
- Secciones eliminadas
- **Elementos eliminados** (nuevo)

## 💾 Persistencia

Todos los cambios se guardan en localStorage al hacer clic en "Guardar Cambios":
- Textos editados
- Imágenes cambiadas
- Widgets agregados
- Secciones eliminadas
- **Elementos eliminados**
- Estilos de texto personalizados

## 🛠️ Contexto Actualizado

### Nuevas Funciones en `TemplateEditorContext`

```typescript
deleteElement(elementId: string): void
restoreElement(elementId: string): void
isElementDeleted(elementId: string): boolean
```

### Nueva Propiedad en `TemplateChanges`

```typescript
deletedElements: string[]  // Array de IDs de elementos eliminados
```

## 📝 Ejemplo Completo

Ver `/components/templates/sections/HeroSection.tsx` para un ejemplo completo de implementación con:
- Secciones eliminables (`DeletableSection`)
- Textos con controles (`EditableTextWithControls`)
- Botones con controles (`EditableButtonWithControls`)
- Imágenes con controles (`EditableImageWithControls`)

## ⚠️ Notas Importantes

1. **Compatibilidad**: Los componentes sin "WithControls" siguen funcionando normalmente
2. **Modo Edición**: Los controles solo aparecen cuando `editMode === true`
3. **Z-Index**: La barra de herramientas tiene `z-50` para aparecer sobre otros elementos
4. **Click Outside**: El menú de agregar widget se cierra al hacer click fuera
