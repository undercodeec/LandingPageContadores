# 🎨 Editor Visual de Plantillas - Tipo Elementor Pro

## ✅ **SISTEMA COMPLETADO**

Se ha implementado un sistema completo de edición visual para plantillas, similar a Elementor Pro, que permite a los usuarios editar textos, cambiar imágenes y agregar widgets personalizados de forma interactiva.

---

## 📋 Tabla de Contenidos

1. [Visión General](#visión-general)
2. [Arquitectura del Sistema](#arquitectura-del-sistema)
3. [Componentes Principales](#componentes-principales)
4. [Flujo de Usuario](#flujo-de-usuario)
5. [Características Implementadas](#características-implementadas)
6. [Cómo Usar](#cómo-usar)
7. [Próximos Pasos](#próximos-pasos)

---

## 🎯 Visión General

### **Objetivo**
Permitir a los usuarios personalizar plantillas de landing pages de forma visual, con una experiencia similar a Elementor Pro, editando contenidos inline y agregando widgets de texto/imagen.

### **Capacidades**
- ✅ **Edición inline de textos** - Clic y editar cualquier texto
- ✅ **Cambio de imágenes** - Subir nuevas imágenes con preview
- ✅ **Agregar widgets** - Widgets de texto e imagen personalizados
- ✅ **Vista previa en vivo** - Ver cambios en tiempo real
- ✅ **Persistencia de cambios** - Los cambios se guardan y persisten
- ✅ **Modo edición ON/OFF** - Alternar entre edición y vista previa

---

## 🏗️ Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────────────┐
│                    TemplateEditorWrapper                    │
│  ┌───────────────────────────────────────────────────────┐  │
│  │           TemplateEditorProvider (Context)            │  │
│  │  ┌─────────────────────────────────────────────────┐  │  │
│  │  │  EditorToolbar (barra superior)                 │  │  │
│  │  │  - Toggle Modo Edición                          │  │  │
│  │  │  - Contador de cambios                          │  │  │
│  │  │  - Guardar / Resetear                           │  │  │
│  │  └─────────────────────────────────────────────────┘  │  │
│  │                                                         │  │
│  │  ┌─────────────────────────────────────────────────┐  │  │
│  │  │  Plantilla Editable (e.g. Professional Classic) │  │  │
│  │  │  ┌──────────────────────────────────────────┐   │  │  │
│  │  │  │  <EditableText>                          │   │  │  │
│  │  │  │  - Contenido editable inline             │   │  │  │
│  │  │  │  - Indicador de hover                    │   │  │  │
│  │  │  │  - Controles Guardar/Cancelar            │   │  │  │
│  │  │  └──────────────────────────────────────────┘   │  │  │
│  │  │  ┌──────────────────────────────────────────┐   │  │  │
│  │  │  │  <EditableImage>                         │   │  │  │
│  │  │  │  - Subir nueva imagen                    │   │  │  │
│  │  │  │  - Preview en vivo                       │   │  │  │
│  │  │  │  - Validación (tipo, tamaño)             │   │  │  │
│  │  │  └──────────────────────────────────────────┘   │  │  │
│  │  │  ┌──────────────────────────────────────────┐   │  │  │
│  │  │  │  <CustomWidgets>                         │   │  │  │
│  │  │  │  - Widgets de texto                      │   │  │  │
│  │  │  │  - Widgets de imagen                     │   │  │  │
│  │  │  │  - Botón eliminar                        │   │  │  │
│  │  │  └──────────────────────────────────────────┘   │  │  │
│  │  └─────────────────────────────────────────────────┘  │  │
│  │                                                         │  │
│  │  ┌─────────────────────────────────────────────────┐  │  │
│  │  │  WidgetPanel (botón flotante +)                 │  │  │
│  │  │  - Agregar widget de texto                      │  │  │
│  │  │  - Agregar widget de imagen                     │  │  │
│  │  │  - Panel lateral con widgets agregados          │  │  │
│  │  └─────────────────────────────────────────────────┘  │  │
│  └─────────────────────────────────────────────────────────┘
└─────────────────────────────────────────────────────────────┘
```

---

## 🧩 Componentes Principales

### **1. TemplateEditorContext** (`/contexts/TemplateEditorContext.tsx`)

**Propósito:** Context global que gestiona el estado de edición.

**Estado:**
```typescript
interface TemplateChanges {
  texts: Record<string, string>;                    // Textos modificados
  images: Record<string, { url: string; file?: File }>; // Imágenes modificadas
  widgets: Widget[];                                // Widgets agregados
}
```

**Funciones:**
- `toggleEditMode()` - Activa/desactiva modo edición
- `updateText(id, content)` - Actualiza un texto
- `updateImage(id, url, file)` - Actualiza una imagen
- `addWidget(widget)` - Agrega un widget
- `removeWidget(id)` - Elimina un widget
- `saveChanges()` - Guarda todos los cambios
- `resetChanges()` - Reinicia todos los cambios
- `getTextContent(id, default)` - Obtiene texto (modificado o default)
- `getImageUrl(id, default)` - Obtiene URL de imagen

**Uso:**
```tsx
const { editMode, updateText, saveChanges } = useTemplateEditor();
```

---

### **2. EditableText** (`/components/editor/EditableText.tsx`)

**Propósito:** Componente que hace que cualquier texto sea editable inline.

**Props:**
```typescript
interface EditableTextProps {
  id: string;              // ID único del texto
  defaultContent: string;  // Contenido por defecto
  className?: string;      // Clases CSS
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div'; // Etiqueta HTML
  children?: React.ReactNode; // Contenido hijo
}
```

**Características:**
- ✅ Edición inline al hacer clic
- ✅ Indicador visual de hover (anillo azul)
- ✅ Botón de editar flotante
- ✅ Controles Guardar/Cancelar
- ✅ Atajos de teclado (Enter = guardar, Esc = cancelar)
- ✅ Solo editable en modo edición

**Uso:**
```tsx
<EditableText
  id="hero-title"
  defaultContent="Título por defecto"
  className="text-4xl font-bold"
  tag="h1"
/>
```

**Interacción:**
1. Usuario activa modo edición
2. Hace clic en el texto → Se activa `contentEditable`
3. Edita el contenido
4. Presiona "Guardar" (o Enter) → Cambio guardado en context
5. El texto persiste aunque cambie de vista

---

### **3. EditableImage** (`/components/editor/EditableImage.tsx`)

**Propósito:** Componente que permite cambiar imágenes con upload.

**Props:**
```typescript
interface EditableImageProps {
  id: string;         // ID único de la imagen
  defaultUrl: string; // URL por defecto
  alt: string;        // Texto alternativo
  className?: string; // Clases CSS
}
```

**Características:**
- ✅ Overlay con botón "Cambiar Imagen" al hover
- ✅ Input file oculto para subir imágenes
- ✅ Preview en vivo antes de guardar
- ✅ Validación de tipo (solo imágenes)
- ✅ Validación de tamaño (máx 5MB)
- ✅ Controles Guardar/Cancelar

**Uso:**
```tsx
<EditableImage
  id="hero-background"
  defaultUrl="https://images.unsplash.com/photo-..."
  alt="Hero background"
  className="w-full h-full object-cover"
/>
```

**Interacción:**
1. Usuario activa modo edición
2. Hace hover sobre imagen → Aparece overlay "Cambiar Imagen"
3. Hace clic → Abre selector de archivos
4. Selecciona imagen → Preview automático
5. Presiona "Guardar Imagen" → Cambio guardado en context
6. La nueva imagen persiste

**Validaciones:**
```typescript
// Tipo de archivo
if (!file.type.startsWith('image/')) {
  alert('Por favor selecciona un archivo de imagen válido');
}

// Tamaño máximo 5MB
if (file.size > 5 * 1024 * 1024) {
  alert('La imagen no debe superar los 5MB');
}
```

---

### **4. WidgetPanel** (`/components/editor/WidgetPanel.tsx`)

**Propósito:** Panel flotante para agregar widgets personalizados.

**Características:**
- ✅ Botón flotante "+" en esquina inferior derecha
- ✅ Menú con opciones: Widget de Texto / Widget de Imagen
- ✅ Panel lateral que muestra widgets agregados
- ✅ Botón eliminar por widget
- ✅ Contador de widgets

**Widgets disponibles:**

1. **Widget de Texto:**
   - Texto editable con EditableText
   - Contenido default: "Haz clic para editar este texto..."
   - Estilo: fondo gris claro, padding

2. **Widget de Imagen:**
   - Imagen editable con EditableImage
   - URL default de Unsplash
   - Responsive, shadow

**Uso:**
```tsx
// Se renderiza automáticamente en TemplateEditorWrapper
<WidgetPanel />
```

**Interacción:**
1. Usuario hace clic en botón "+"
2. Selecciona "Texto" o "Imagen"
3. Widget se agrega al final de la plantilla
4. Puede editar contenido con EditableText/EditableImage
5. Puede eliminar con botón de basurero

---

### **5. CustomWidgets** (`/components/editor/CustomWidgets.tsx`)

**Propósito:** Renderiza todos los widgets agregados por el usuario.

**Características:**
- ✅ Itera sobre `changes.widgets`
- ✅ Renderiza widget de texto o imagen según tipo
- ✅ Botón eliminar visible en hover (modo edición)
- ✅ Estilos con spacing y cards

**Uso:**
```tsx
// Se incluye en la plantilla editable
<CustomWidgets />
```

**Renderizado:**
```tsx
{widget.type === 'text' ? (
  <EditableText
    id={`widget-text-${widget.id}`}
    defaultContent={widget.content}
    className="text-lg text-gray-700"
    tag="p"
  />
) : (
  <EditableImage
    id={`widget-image-${widget.id}`}
    defaultUrl={widget.content}
    alt={`Widget imagen ${index + 1}`}
    className="w-full h-auto object-cover"
  />
)}
```

---

### **6. EditorToolbar** (`/components/editor/EditorToolbar.tsx`)

**Propósito:** Barra superior de control del editor.

**Características:**
- ✅ Botón "Modo Edición" / "Vista Previa"
- ✅ Contador de cambios (textos, imágenes, widgets)
- ✅ Botón "Guardar Cambios" (verde)
- ✅ Botón "Resetear" (rojo)
- ✅ Indicador de estado
- ✅ Banner informativo en modo edición

**Visualización:**
```
┌────────────────────────────────────────────────────────────┐
│ 🎨 Editor de Plantilla  [Modo Edición ▼]  [2 textos | 1   │
│                                             imagen | 0     │
│                                             widgets]       │
│                         [Resetear] [Guardar Cambios]      │
└────────────────────────────────────────────────────────────┘
│ 🎨 Modo Edición Activo: Haz clic en cualquier texto o    │
│ imagen para editarlo. Usa el botón + para agregar widgets│
└────────────────────────────────────────────────────────────┘
```

**Estados:**
- **Sin cambios:** "Sin cambios pendientes" (verde)
- **Con cambios:** Muestra contador y botones de acción

---

### **7. TemplateEditorWrapper** (`/components/editor/TemplateEditorWrapper.tsx`)

**Propósito:** Wrapper principal que envuelve todo el sistema de edición.

**Uso:**
```tsx
<TemplateEditorWrapper>
  <ProfessionalClassicTemplateEditable />
</TemplateEditorWrapper>
```

**Responsabilidades:**
- Provee `TemplateEditorProvider`
- Renderiza `EditorToolbar`
- Renderiza contenido con espacio para toolbar
- Renderiza `WidgetPanel`

---

### **8. ProfessionalClassicTemplateEditable** (`/components/templates/ProfessionalClassicTemplateEditable.tsx`)

**Propósito:** Versión editable de la plantilla Professional Classic.

**Cambios principales:**
```tsx
// ANTES (plantilla normal)
<h1 className="text-4xl font-bold">
  No tiene que enfrentar sus impuestos solo.
</h1>

// DESPUÉS (plantilla editable)
<EditableText
  id="hero-title"
  defaultContent="No tiene que enfrentar sus impuestos solo."
  className="text-4xl font-bold"
  tag="h1"
/>
```

**Elementos editables implementados:**
- ✅ Nombre de empresa (navbar)
- ✅ Tagline de empresa
- ✅ Título hero
- ✅ Subtítulo hero
- ✅ Texto de botón hero
- ✅ Imagen de fondo hero
- ✅ Títulos de servicios (4 servicios)
- ✅ Descripciones de servicios
- ✅ Features de servicios
- ✅ Título sección "Sobre Nosotros"
- ✅ Descripción "Sobre Nosotros"
- ✅ Imagen "Sobre Nosotros"
- ✅ Título sección tributaria
- ✅ Descripción tributaria
- ✅ Imagen tributaria
- ✅ Información de contacto (dirección, teléfono, email)
- ✅ Copyright footer
- ✅ **+ Todos los widgets personalizados agregados**

**Total:** ~30+ elementos editables

---

### **9. TemplateEditorPage** (`/components/dashboard/TemplateEditorPage.tsx`)

**Propósito:** Página dedicada para el editor de plantillas.

**Características:**
- ✅ Botón "Volver" flotante
- ✅ Renderiza TemplateEditorWrapper
- ✅ Recibe tipo de plantilla por URL params
- ✅ Background gris

**Ruta:** `/dashboard/templates/:id/edit`

---

## 🎬 Flujo de Usuario

### **Flujo Completo: Desde Landing Page hasta Edición**

```
1. Usuario en Landing Page (/)
   ↓
2. Scroll a sección "Plantillas"
   ↓
3. Ve la tarjeta "Profesional Classic"
   ↓
4. Hace clic en "🎨 Probar Editor Visual" (botón morado)
   ↓
5. Navega a /dashboard/templates/professional-classic/edit
   ↓
6. Se carga TemplateEditorPage con:
   - EditorToolbar (arriba)
   - ProfessionalClassicTemplateEditable (centro)
   - WidgetPanel (flotante)
   ↓
7. Usuario ve la plantilla en MODO PREVIEW (editMode = false)
   ↓
8. Hace clic en "Modo Edición" (toolbar)
   ↓
9. editMode = true → Todos los elementos editables se activan
   ↓
10. Opciones disponibles:
    ├─ Editar texto: Clic en cualquier texto → Editar inline
    ├─ Cambiar imagen: Hover → "Cambiar Imagen" → Upload
    └─ Agregar widget: Clic en "+" → Seleccionar tipo → Agregar
   ↓
11. Realiza cambios (textos, imágenes, widgets)
    → Contador en toolbar se actualiza
   ↓
12. Hace clic en "Guardar Cambios" (toolbar)
    → Cambios guardados en localStorage
    → Alert: "¡Cambios guardados exitosamente!"
   ↓
13. Puede alternar a "Vista Previa" para ver resultado final
   ↓
14. Cambios persisten incluso al recargar página
```

---

### **Flujo de Edición de Texto**

```
1. Usuario en Modo Edición (editMode = true)
   ↓
2. Ve un <EditableText> (e.g., título hero)
   ↓
3. Hace hover → Anillo azul aparece + icono de lápiz
   ↓
4. Hace clic en el texto
   ↓
5. contentEditable = true
   ↓
6. Puede escribir libremente
   ↓
7. Presiona Enter (o clic en "Guardar")
   ↓
8. updateText(id, newContent) llamado
   ↓
9. Estado actualizado en context
   ↓
10. Texto permanece con nuevo contenido
```

---

### **Flujo de Cambio de Imagen**

```
1. Usuario en Modo Edición
   ↓
2. Hace hover sobre <EditableImage>
   ↓
3. Overlay negro aparece con botón "Cambiar Imagen"
   ↓
4. Hace clic en botón
   ↓
5. Input file se abre (nativo del navegador)
   ↓
6. Selecciona imagen de su computadora
   ↓
7. Validaciones:
   ├─ ¿Es imagen? → Si no, alert error
   └─ ¿Menor a 5MB? → Si no, alert error
   ↓
8. Si pasa validaciones:
   - FileReader lee archivo
   - Crea preview (base64)
   - Muestra preview en la imagen
   ↓
9. Usuario ve preview
   ↓
10. Hace clic en "Guardar Imagen"
    ↓
11. updateImage(id, previewUrl, file) llamado
    ↓
12. Estado actualizado en context
    ↓
13. Nueva imagen permanece
```

---

### **Flujo de Agregar Widget**

```
1. Usuario en Modo Edición
   ↓
2. Ve botón flotante "+" (esquina inferior derecha)
   ↓
3. Hace clic en "+"
   ↓
4. Menú aparece con opciones:
   ├─ Widget de Texto (azul)
   └─ Widget de Imagen (verde)
   ↓
5. Selecciona opción (e.g., "Widget de Texto")
   ↓
6. addWidget() llamado con:
   {
     type: 'text',
     content: 'Haz clic para editar...',
     position: N,
     sectionId: 'custom-widgets'
   }
   ↓
7. Widget agregado al array changes.widgets
   ↓
8. <CustomWidgets> re-renderiza
   ↓
9. Nuevo widget aparece al final de la plantilla
   ↓
10. Usuario puede:
    ├─ Editar contenido (con EditableText/EditableImage)
    └─ Eliminar widget (botón basurero en hover)
```

---

## ✨ Características Implementadas

### **1. Edición Inline de Textos** ✅

**Qué puede hacer el usuario:**
- Editar títulos, subtítulos, párrafos, botones
- Cambiar nombres de empresa, slogans
- Modificar descripciones de servicios
- Actualizar información de contacto

**Cómo funciona:**
```tsx
<EditableText
  id="unique-id"
  defaultContent="Contenido original"
  className="text-styles"
  tag="h1"
/>
```

**IDs implementados:** (30+ textos editables)
- `company-name`
- `company-tagline`
- `hero-title`
- `hero-subtitle`
- `hero-button`
- `hero-contact-text`
- `service-individual-title`
- `service-individual-desc`
- `service-individual-feature-1/2/3/4`
- `service-business-title`
- `about-title`
- `about-description-1/2`
- `contact-address`
- `contact-phone`
- `contact-email`
- ... y muchos más

---

### **2. Cambio de Imágenes** ✅

**Qué puede hacer el usuario:**
- Cambiar imagen de fondo del hero
- Actualizar imagen "Sobre Nosotros"
- Cambiar imagen sección tributaria
- Subir imágenes en widgets

**Validaciones:**
- ✅ Solo archivos de imagen (JPG, PNG, GIF, etc.)
- ✅ Tamaño máximo 5MB
- ✅ Preview antes de guardar

**IDs implementados:**
- `hero-background`
- `about-image`
- `tax-section-image`
- `widget-image-{widgetId}` (dinámico)

---

### **3. Widgets Personalizados** ✅

**Tipos de widgets:**

#### **Widget de Texto**
- Contenido editable
- Estilo: Card con fondo gris
- Default: "Haz clic para editar este texto..."

#### **Widget de Imagen**
- Imagen editable (subir nueva)
- Estilo: Shadow, rounded
- Default: Imagen placeholder de Unsplash

**Funcionalidades:**
- ✅ Agregar múltiples widgets
- ✅ Reordenar (por orden de inserción)
- ✅ Editar contenido de cada widget
- ✅ Eliminar widgets individuales
- ✅ Panel lateral muestra todos los widgets

---

### **4. Modo Edición / Vista Previa** ✅

**Modo Edición (editMode = true):**
- Todos los textos son editables (hover → anillo azul)
- Todas las imágenes muestran overlay "Cambiar Imagen"
- Botón "+" visible para agregar widgets
- Toolbar muestra "Vista Previa" para salir

**Modo Vista Previa (editMode = false):**
- Plantilla se ve normal (sin indicadores de edición)
- No se puede editar nada
- Solo visualización del resultado final
- Toolbar muestra "Modo Edición" para volver a editar

---

### **5. Persistencia de Cambios** ✅

**Guardado:**
```typescript
const saveChanges = async () => {
  localStorage.setItem('template-changes', JSON.stringify(changes));
  alert('¡Cambios guardados exitosamente!');
};
```

**Datos guardados:**
```json
{
  "texts": {
    "hero-title": "Mi nuevo título personalizado",
    "company-name": "MI EMPRESA S.A."
  },
  "images": {
    "hero-background": {
      "url": "data:image/jpeg;base64,..."
    }
  },
  "widgets": [
    {
      "id": "widget-123456",
      "type": "text",
      "content": "Mi texto personalizado",
      "position": 0,
      "sectionId": "custom-widgets"
    }
  ]
}
```

**Carga:**
- Al abrir editor, se cargan cambios de localStorage
- Si no hay cambios guardados, usa valores por defecto

**Reset:**
```typescript
const resetChanges = () => {
  setChanges({ texts: {}, images: {}, widgets: [] });
  localStorage.removeItem('template-changes');
};
```

---

### **6. Contador de Cambios** ✅

**Visualización en Toolbar:**
```
[2 textos] • [1 imágenes] • [3 widgets]
```

**Actualización en tiempo real:**
- Cada vez que se edita algo, el contador se actualiza
- Ayuda al usuario a saber cuántos cambios ha hecho

---

### **7. Interfaz Visual Atractiva** ✅

**Colores:**
- Modo Edición: Gradiente morado-azul (toolbar)
- Elementos editables: Anillo azul al hover
- Guardar: Verde
- Eliminar: Rojo
- Widgets: Morado

**Animaciones:**
- Transiciones suaves al activar edición
- Fade in/out de controles
- Hover effects
- Motion/Framer Motion para WidgetPanel

**Iconografía:**
- Lucide React icons
- Edit3, Eye, Save, RotateCcw, Plus, Trash2, etc.

---

## 📱 Cómo Usar

### **Para Desarrolladores**

#### **1. Agregar Editor a una Nueva Plantilla**

```tsx
// 1. Crear versión editable de la plantilla
// /components/templates/MiPlantillaEditable.tsx

import { EditableText } from '../editor/EditableText';
import { EditableImage } from '../editor/EditableImage';
import { CustomWidgets } from '../editor/CustomWidgets';

export function MiPlantillaEditable() {
  return (
    <div>
      <EditableText
        id="mi-titulo"
        defaultContent="Título Original"
        className="text-4xl"
        tag="h1"
      />
      
      <EditableImage
        id="mi-imagen"
        defaultUrl="https://example.com/image.jpg"
        alt="Mi imagen"
        className="w-full"
      />
      
      {/* Al final, agregar widgets personalizados */}
      <CustomWidgets />
    </div>
  );
}
```

#### **2. Agregar Ruta en App.tsx**

```tsx
import { MiPlantillaEditable } from './components/templates/MiPlantillaEditable';

// En TemplateEditorPage.tsx
{templateType === 'mi-plantilla' && <MiPlantillaEditable />}
```

#### **3. Agregar Botón en Templates.tsx**

```tsx
{template.type === 'mi-plantilla' && (
  <button 
    className="..."
    onClick={() => navigate('/dashboard/templates/mi-plantilla/edit')}
  >
    🎨 Probar Editor Visual
  </button>
)}
```

---

### **Para Usuarios Finales**

#### **1. Acceder al Editor**

1. Ir a la landing page (/)
2. Scroll a sección "Plantillas"
3. Buscar "Profesional Classic"
4. Clic en "🎨 Probar Editor Visual"

#### **2. Editar Textos**

1. Clic en "Modo Edición" (toolbar)
2. Hacer clic en cualquier texto
3. Editar libremente
4. Presionar "Guardar" o Enter
5. ¡Listo! Cambio guardado

#### **3. Cambiar Imágenes**

1. Modo Edición activado
2. Hacer hover sobre imagen
3. Clic en "Cambiar Imagen"
4. Seleccionar archivo de tu PC
5. Ver preview
6. Clic en "Guardar Imagen"

#### **4. Agregar Widgets**

1. Modo Edición activado
2. Clic en botón "+" (esquina inferior derecha)
3. Seleccionar "Texto" o "Imagen"
4. Widget aparece al final
5. Editar contenido del widget
6. (Opcional) Eliminar con botón de basurero

#### **5. Guardar Todo**

1. Hacer todos los cambios deseados
2. Revisar contador en toolbar (e.g., "2 textos | 1 imágenes | 3 widgets")
3. Clic en "Guardar Cambios" (verde)
4. Ver confirmación: "¡Cambios guardados exitosamente!"

#### **6. Ver Resultado Final**

1. Clic en "Vista Previa" (toolbar)
2. Ver plantilla sin indicadores de edición
3. Navegar libremente
4. (Opcional) Volver a "Modo Edición" para más cambios

---

## 🔮 Próximos Pasos (Backend & Entrega)

### **Fase 2: Integración Backend**

Ahora que los componentes de edición están completos, el siguiente paso es implementar la lógica de backend para:

#### **1. Guardar Cambios en Base de Datos**

```typescript
// Ejemplo de estructura en Supabase
table: template_customizations {
  id: uuid
  user_id: uuid (FK)
  template_type: string
  changes: jsonb // { texts: {}, images: {}, widgets: [] }
  created_at: timestamp
  updated_at: timestamp
}
```

**API endpoints necesarios:**
- `POST /api/templates/save` - Guardar cambios
- `GET /api/templates/:userId/:templateType` - Cargar cambios guardados
- `DELETE /api/templates/:id` - Eliminar customización

#### **2. Upload de Imágenes a Storage**

```typescript
// Subir imágenes a Supabase Storage o S3
const uploadImage = async (file: File) => {
  const formData = new FormData();
  formData.append('image', file);
  
  const response = await fetch('/api/upload', {
    method: 'POST',
    body: formData
  });
  
  const { url } = await response.json();
  return url; // URL pública de la imagen
};
```

**Flujo:**
1. Usuario sube imagen
2. Frontend sube a storage (Supabase/S3)
3. Recibe URL pública
4. Guarda URL en `changes.images[id].url`
5. Al renderizar, usa URL pública

#### **3. Generación de HTML Estático**

Cuando el usuario compra y finaliza la plantilla:

```typescript
// Backend genera HTML estático con cambios aplicados
const generateStaticHTML = (templateType, changes) => {
  // 1. Cargar plantilla base
  const template = loadTemplate(templateType);
  
  // 2. Aplicar cambios de textos
  for (const [id, content] of Object.entries(changes.texts)) {
    template.replaceText(id, content);
  }
  
  // 3. Aplicar cambios de imágenes
  for (const [id, { url }] of Object.entries(changes.images)) {
    template.replaceImage(id, url);
  }
  
  // 4. Insertar widgets
  for (const widget of changes.widgets) {
    template.insertWidget(widget);
  }
  
  // 5. Exportar HTML + CSS + JS
  return {
    html: template.toHTML(),
    css: template.toCSS(),
    js: template.toJS()
  };
};
```

#### **4. Deploy Automático**

```typescript
// Subir a servidor del usuario
const deployWebsite = async (userId, html, css, js) => {
  // Opción 1: Subir a subdomain
  // → {userId}.landingpage.ec
  
  // Opción 2: Generar ZIP para descarga
  const zip = createZip({ 
    'index.html': html,
    'styles.css': css,
    'script.js': js,
    'assets/': images
  });
  
  return { downloadUrl: zip.url };
};
```

#### **5. Flujo Completo de Compra**

```
1. Usuario edita plantilla en TemplateEditorPage
   ↓
2. Guarda cambios → Backend guarda en DB
   ↓
3. Hace clic en "Comprar Plantilla"
   ↓
4. Redirige a checkout (Stripe/PayPhone)
   ↓
5. Pago exitoso → Webhook recibido
   ↓
6. Backend ejecuta:
   a) Carga cambios guardados de DB
   b) Genera HTML estático con cambios
   c) Sube imágenes a storage permanente
   d) Deploy a subdomain o genera ZIP
   ↓
7. Usuario recibe:
   - Email con link al sitio
   - Dashboard con acceso al sitio
   - (Opcional) ZIP descargable
```

---

### **Tareas Pendientes (Backend)**

- [ ] **Crear tabla `template_customizations` en Supabase**
- [ ] **Implementar API `POST /api/templates/save`**
- [ ] **Implementar API `GET /api/templates/:userId/:templateType`**
- [ ] **Configurar Supabase Storage para imágenes**
- [ ] **Crear función `uploadImage()`**
- [ ] **Implementar generador de HTML estático**
- [ ] **Configurar deploy automático (subdomain o ZIP)**
- [ ] **Integrar con flujo de pago (Stripe webhook)**
- [ ] **Agregar página de "Mis Sitios" en dashboard**
- [ ] **Implementar preview del sitio generado**

---

## 📊 Métricas y Analytics

### **Eventos a Trackear**

```typescript
// Google Analytics / Mixpanel
analytics.track('Template Editor Opened', {
  templateType: 'professional-classic',
  userId: user.id
});

analytics.track('Text Edited', {
  textId: 'hero-title',
  templateType: 'professional-classic'
});

analytics.track('Image Changed', {
  imageId: 'hero-background',
  fileSize: file.size
});

analytics.track('Widget Added', {
  widgetType: 'text',
  totalWidgets: changes.widgets.length
});

analytics.track('Template Saved', {
  totalTextsEdited: Object.keys(changes.texts).length,
  totalImagesChanged: Object.keys(changes.images).length,
  totalWidgets: changes.widgets.length
});
```

---

## 🎉 Conclusión

Se ha implementado exitosamente un **sistema completo de edición visual de plantillas** con las siguientes capacidades:

✅ **Edición inline de textos** - 30+ textos editables  
✅ **Cambio de imágenes** - Upload con preview y validación  
✅ **Widgets personalizados** - Texto e imagen  
✅ **Modo Edición / Vista Previa** - Toggle instantáneo  
✅ **Persistencia de cambios** - localStorage (temporal)  
✅ **Interfaz visual atractiva** - Gradientes, animaciones, UX pulido  
✅ **Contador de cambios** - Feedback en tiempo real  
✅ **Botón "Probar Editor"** - Acceso directo desde landing page

**Estado actual:** Frontend 100% completado  
**Próximo paso:** Integración backend para persistencia permanente y entrega de proyectos

¿Listo para la Fase 2? 🚀
