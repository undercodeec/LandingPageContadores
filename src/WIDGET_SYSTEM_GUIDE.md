# 🎨 Sistema de Widgets Dinámicos - Guía Completa

## 🌟 Características Principales

### ✅ Implementado Completamente

1. **Agregar Widgets Dinámicamente**
   - Los widgets se insertan **arriba** del elemento desde donde se agregan
   - Los widgets agregados son completamente editables
   - Se guardan en localStorage al hacer "Guardar Cambios"

2. **Comportamiento Especial por Tipo de Elemento**
   - **Textos e Imágenes**: Botón "+" muestra menú con opciones (Texto | Imagen | Video)
   - **Botones**: Botón "Agregar Botón" crea otro botón directamente sin menú

3. **Tipos de Widgets Disponibles**
   - 📝 **Texto**: Párrafo editable con estilos
   - 🖼️ **Imagen**: Imagen con URL editable
   - 🎬 **Video**: Soporte para embeds de YouTube/Vimeo
   - 🔘 **Botón**: Botón con acción configurable

## 🚀 Cómo Funciona

### Flujo de Usuario

```
1. Usuario activa modo edición
2. Pasa el mouse sobre un elemento (texto, imagen, botón)
3. Aparece barra flotante arriba del elemento
4. Hace clic en "Agregar" (textos/imágenes) o "Agregar Botón" (botones)
5. Se inserta el nuevo widget arriba del elemento actual
6. El widget aparece inmediatamente y es editable
7. Usuario hace clic en "Guardar Cambios" para persistir
```

### Ejemplo Visual

```
┌─────────────────────────────────┐
│   [+ Agregar] [🗑️ Eliminar]    │  ← Barra flotante
└─────────────────────────────────┘
┌─────────────────────────────────┐
│  NUEVO WIDGET INSERTADO AQUÍ   │  ← Widget agregado
└─────────────────────────────────┘
┌─────────────────────────────────┐
│  Elemento Original (hover)      │  ← Elemento desde donde se agregó
└─────────────────────────────────┘
```

## 📁 Arquitectura de Archivos

### Componentes Principales

```
/components/editor/
├── EditableTextWithControls.tsx      # Texto con controles
├── EditableImageWithControls.tsx     # Imagen con controles
├── EditableButtonWithControls.tsx    # Botón con controles especiales
├── EditableElementWrapper.tsx        # Wrapper con botones de control
├── DynamicWidget.tsx                 # Renderiza widgets dinámicos
└── WidgetRenderer.tsx                # Renderiza widgets en posición
```

### Contexto

```typescript
// /contexts/TemplateEditorContext.tsx

interface Widget {
  id: string;
  type: 'text' | 'image' | 'video' | 'button';
  content: string;
  insertAfter: string;  // ID del elemento después del cual se inserta
  url?: string;         // Para imágenes y videos
  buttonColor?: string; // Para botones
  buttonAction?: ButtonAction;
}
```

## 💻 Uso en Componentes

### Actualizar una Sección

**Antes:**
```tsx
import { EditableText } from '../../editor/EditableText';
import { EditableImage } from '../../editor/EditableImage';

<EditableText id="title" defaultContent="Título" tag="h2" />
<EditableImage id="img" defaultUrl="..." alt="..." />
```

**Después:**
```tsx
import { EditableTextWithControls } from '../../editor/EditableTextWithControls';
import { EditableImageWithControls } from '../../editor/EditableImageWithControls';

<EditableTextWithControls id="title" defaultContent="Título" tag="h2" />
<EditableImageWithControls id="img" defaultUrl="..." alt="..." />
```

### Para Botones

**Antes:**
```tsx
import { EditableButton } from '../../editor/EditableButton';

<EditableButton
  id="cta-button"
  defaultColor="#218089"
  defaultAction={{ type: 'whatsapp', ... }}
>
  Contenido
</EditableButton>
```

**Después:**
```tsx
import { EditableButtonWithControls } from '../../editor/EditableButtonWithControls';
import { EditableText } from '../../editor/EditableText';

<EditableButtonWithControls
  id="cta-button"
  defaultColor="#218089"
  defaultAction={{ type: 'whatsapp', ... }}
>
  <EditableText id="btn-text" defaultContent="Click aquí" tag="span" />
</EditableButtonWithControls>
```

## 🎯 Comportamientos Específicos

### 1. Textos e Imágenes

Al hacer hover, se muestra:
- **Botón "Agregar"** → Abre menú desplegable con:
  - 📝 Texto
  - 🖼️ Imagen
  - 🎬 Video
- **Botón "Eliminar"** → Elimina el elemento (con confirmación)

### 2. Botones

Al hacer hover, se muestra:
- **Botón "Agregar Botón"** → Crea otro botón directamente (sin menú)
- **Botón "Eliminar"** → Elimina el botón (con confirmación)

### 3. Widgets Dinámicos

Los widgets insertados tienen:
- Todos los controles de edición del tipo original
- Botones de "Agregar" y "Eliminar"
- Se renderizan en la posición correcta (arriba del elemento de origen)

## 🔄 Sistema de Posicionamiento

### ¿Cómo se Insertan los Widgets?

```typescript
// El componente WidgetRenderer se coloca ANTES del elemento
<>
  <WidgetRenderer afterElementId={elementId} />  {/* Widgets insertados */}
  <EditableElement {...props} />                 {/* Elemento original */}
</>
```

### ¿Cómo se Trackean?

```typescript
// Cada widget almacena el ID del elemento después del cual se inserta
const widget = {
  id: 'widget-123',
  type: 'text',
  content: 'Nuevo texto',
  insertAfter: 'hero-title'  // Se renderiza ANTES de hero-title
}
```

## 💾 Persistencia

### LocalStorage

Los widgets se guardan en `localStorage` con esta estructura:

```json
{
  "widgets": [
    {
      "id": "widget-1234567890-abc123",
      "type": "text",
      "content": "Mi nuevo texto",
      "insertAfter": "hero-title"
    },
    {
      "id": "widget-1234567891-def456",
      "type": "button",
      "content": "Nuevo Botón",
      "insertAfter": "hero-cta-button",
      "buttonColor": "#218089",
      "buttonAction": {
        "type": "whatsapp",
        "whatsappNumber": "593999999999"
      }
    }
  ]
}
```

## 🎨 Estilos y UX

### Barra de Herramientas

```tsx
// Posición: -top-10 (arriba del elemento)
// Background: bg-white con shadow-xl
// Border: border-gray-200
// Z-index: z-50 (sobre otros elementos)
```

### Bordes Visuales

- **Textos/Imágenes**: Borde azul punteado (`border-blue-400`)
- **Botones**: Borde púrpura punteado (`border-purple-400`)

### Colores de Botones

- **Agregar**: `bg-[#218089]` (Teal principal)
- **Eliminar**: `bg-red-500`
- **Confirmación Sí**: `bg-red-500`
- **Confirmación No**: `bg-gray-300`

## 🐛 Debugging

### Verificar Widgets en Consola

```javascript
// En DevTools Console
const changes = JSON.parse(localStorage.getItem('template-changes'));
console.log('Widgets:', changes?.widgets);
```

### Verificar Renderizado

```javascript
// Los widgets deben aparecer en el DOM antes del elemento de origen
// Buscar elementos con id que empiece con "widget-"
document.querySelectorAll('[id^="widget-"]');
```

## ✅ Checklist de Implementación

Para agregar el sistema a una nueva sección:

- [ ] Importar `EditableTextWithControls` en lugar de `EditableText`
- [ ] Importar `EditableImageWithControls` en lugar de `EditableImage`
- [ ] Importar `EditableButtonWithControls` en lugar de `EditableButton`
- [ ] Mantener el `DeletableSection` wrapper
- [ ] Verificar que los IDs sean únicos
- [ ] Probar agregando widgets en modo edición
- [ ] Verificar persistencia con "Guardar Cambios"

## 📚 Ejemplos Completos

### Secciones Ya Actualizadas

1. ✅ **HeroSection** (`/components/templates/sections/HeroSection.tsx`)
   - Textos con controles
   - Botón CTA con controles
   - Imagen de fondo con controles

2. ✅ **AboutSection** (`/components/templates/sections/AboutSection.tsx`)
   - Título y descripciones con controles
   - Imagen con controles

### Próximas a Actualizar

- [ ] ServicesSection
- [ ] TaxLawsSection
- [ ] ContactSection
- [ ] QuickLinksSection

## 🎓 Conceptos Clave

### Widget vs Elemento

- **Elemento**: Componente estático del template original
- **Widget**: Componente dinámico agregado por el usuario

### insertAfter vs position

- **insertAfter**: ID del elemento después del cual se inserta (más flexible)
- **position**: Índice numérico (menos flexible, puede generar conflictos)

### Render Order

```
1. WidgetRenderer busca widgets con insertAfter === elementId
2. Renderiza todos los widgets encontrados
3. Renderiza el elemento original
4. Resultado: Widgets aparecen ARRIBA del elemento
```

## 🔮 Próximas Mejoras

- [ ] Drag & drop para reordenar widgets
- [ ] Duplicar widgets existentes
- [ ] Templates de widgets predefinidos
- [ ] Historias de versiones (undo/redo)
- [ ] Exportar widgets como componentes reutilizables
