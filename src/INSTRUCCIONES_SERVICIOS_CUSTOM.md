# 📋 Sistema de Servicios Personalizados - Guía Completa

## ✅ Sistema Completamente Implementado

### 🎯 Funcionalidades

El sistema permite **agregar y eliminar servicios dinámicamente** en la sección de servicios, manteniendo el diseño consistente con las tarjetas existentes.

## 🧪 Cómo Probar el Sistema

### Paso 1: Activar Modo Edición

1. **Abre la aplicación** en tu navegador
2. **Activa el modo edición** usando el toggle del toolbar superior
3. **Desplázate** hasta la sección de "Servicios"

### Paso 2: Agregar un Nuevo Servicio

1. En modo edición, verás una **tarjeta especial con borde punteado** que dice:
   - **"+ Agregar Servicio"**
   - "Haz clic para agregar un nuevo servicio"
   
2. **Haz clic** en esa tarjeta

3. Se abre un **modal elegante** con el formulario:

### 📝 Formulario de Nuevo Servicio

El formulario tiene los siguientes campos:

#### **Nombre del Servicio** (obligatorio)
- Ejemplo: "Asesoría Tributaria", "Consultoría Financiera", etc.
- Campo de texto simple

#### **Descripción** (opcional)
- Describe brevemente el servicio
- Campo de texto área con 3 líneas
- Ejemplo: "Servicios especializados en planificación tributaria"

#### **URL de Imagen** (opcional)
- Puedes agregar la URL de una imagen
- Si no agregas imagen, se muestra un emoji por defecto (📋)
- Ejemplo: `https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=200`
- Incluye **vista previa** de la imagen

#### **Imagen del Servicio** (opcional)
Tienes **dos opciones** para agregar una imagen:

##### **Opción 1: URL de Imagen**
- Ingresa la URL directa de una imagen
- Ejemplo: `https://ejemplo.com/imagen.png`
- Se deshabilita si cargas un archivo local
- La imagen se carga desde la URL proporcionada

##### **Opción 2: Cargar desde Dispositivo** ⭐ NUEVO
- Haz clic en el botón **"Seleccionar imagen"**
- Selecciona una imagen desde tu computadora/dispositivo
- **Formatos aceptados**: JPG, PNG, GIF, SVG
- **Tamaño máximo**: 5MB
- **Validación automática** de tipo y tamaño de archivo
- La imagen se convierte a **base64** automáticamente
- Se guarda en localStorage sin necesidad de servidor
- Se deshabilita la opción de URL mientras haya un archivo seleccionado

##### **Vista Previa de Imagen**
Cuando cargas una imagen (URL o archivo), verás:
- **Miniatura** de la imagen (20x20)
- **Información del archivo** (si es local):
  - Nombre del archivo
  - Tamaño en KB
  - Tipo de archivo
- **Botón rojo ❌** para quitar la imagen
- **Vista previa en tiempo real** en la tarjeta inferior

##### **Emoji por Defecto**
- Si **no agregas imagen**, se muestra 📋 automáticamente
- Mantiene el diseño consistente

#### **Características del Servicio** (lista dinámica)
- Por defecto comienza con 1 campo vacío
- Puedes **agregar más características** con el botón "+ Agregar otra característica"
- Puedes **eliminar características** con el icono de basura (🗑️)
- Cada característica se muestra con viñetas (•) en la vista previa

### 👀 Vista Previa en Tiempo Real

Mientras completas el formulario, la sección **"Vista Previa"** muestra cómo se verá el servicio:
- **Mismo diseño** que las tarjetas existentes
- **Gradiente azul** (#1a2c5b → #2d4a8c)
- **Esquinas redondeadas**
- **Efecto hover** (hover:scale-105)
- **Ícono circular** en la parte superior
- **Tipografía** consistente con el diseño actual

### 💾 Guardar el Servicio

1. Una vez completado el formulario, haz clic en **"Guardar Servicio"**
2. El modal se cierra automáticamente
3. El **nuevo servicio aparece** al final del grid de servicios
4. Tiene el **mismo diseño** que las tarjetas existentes

### 🗑️ Eliminar un Servicio Personalizado

1. En **modo edición**, cada servicio personalizado tiene un **botón rojo** en la esquina superior derecha
2. El botón muestra un ícono de basura (🗑️)
3. Haz clic en el botón
4. Aparece una **confirmación**: "¿Estás seguro de eliminar este servicio?"
5. Confirma para eliminar

**Nota:** Los servicios **predeterminados** (Persona, Empresas, Auditoría, etc.) **NO** tienen botón de eliminar. Solo los servicios agregados por el usuario pueden eliminarse.

### 💾 Guardar y Persistir Cambios

1. Después de agregar/eliminar servicios, haz clic en **"Guardar Cambios"** en el toolbar
2. Los servicios se guardan en **localStorage**
3. **Recarga la página** (F5)
4. **Activa modo edición** nuevamente
5. **Verifica** que los servicios siguen ahí

## 🎨 Diseño Visual

### Tarjeta de Servicio Personalizado

```
┌─────────────────────────────────────────┐
│              [🗑️ Eliminar]             │ ← Solo en modo edición
│                                         │
│         ┌─────────────────┐            │
│         │   [Imagen/📋]   │            │
│         └─────────────────┘            │
│                                         │
│        Nombre del Servicio              │
│                                         │
│     Descripción del servicio...         │
│                                         │
│     • Característica 1                  │
│     • Característica 2                  │
│     • Característica 3                  │
│                                         │
└─────────────────────────────────────────┘
```

### Botón "Agregar Servicio" (Solo Modo Edición)

```
┌─────────────────────────────────────────┐
│         ╔═════════════════╗            │
│         ║   Borde         ║            │
│         ║   Punteado      ║            │
│         ╚═════════════════╝            │
│                                         │
│            ┌─────────┐                 │
│            │    +    │                 │
│            └─────────┘                 │
│                                         │
│        Agregar Servicio                 │
│                                         │
│  Haz clic para agregar un nuevo servicio│
│                                         │
└─────────────────────────────────────────┘
```

## 🧪 Escenarios de Prueba

### ✅ Prueba 1: Agregar Servicio Completo

1. Activa modo edición
2. Haz clic en "Agregar Servicio"
3. Completa todos los campos:
   - **Nombre**: "Consultoría Financiera"
   - **Descripción**: "Asesoramiento experto en gestión financiera"
   - **Imagen**: `https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=200`
   - **Características**:
     - "Análisis de estados financieros"
     - "Proyecciones de flujo de caja"
     - "Optimización de costos"
4. Haz clic en "Guardar Servicio"
5. **Verifica**:
   - ✅ El servicio aparece al final del grid
   - ✅ Tiene el mismo diseño que los demás
   - ✅ Muestra la imagen correctamente
   - ✅ Muestra todas las características con viñetas

### ✅ Prueba 2: Agregar Servicio Mínimo

1. Haz clic en "Agregar Servicio"
2. Solo completa:
   - **Nombre**: "Servicio Express"
3. Deja el resto vacío
4. Haz clic en "Guardar Servicio"
5. **Verifica**:
   - ✅ El servicio aparece con emoji por defecto (📋)
   - ✅ No muestra descripción ni características
   - ✅ Sigue manteniendo el diseño consistente

### ✅ Prueba 3: Agregar Múltiples Características

1. Haz clic en "Agregar Servicio"
2. Completa:
   - **Nombre**: "Auditoría Integral"
   - **Características**: Agrega 5 características usando "+ Agregar otra característica"
3. **Verifica**:
   - ✅ Todas las características se muestran en la vista previa
   - ✅ Puedes eliminar características individualmente
   - ✅ Al guardar, todas se mantienen

### ✅ Prueba 4: Cancelar Creación

1. Haz clic en "Agregar Servicio"
2. Completa varios campos
3. Haz clic en "Cancelar" o en la X
4. **Verifica**:
   - ✅ El modal se cierra
   - ✅ No se crea ningún servicio
   - ✅ El formulario se resetea

### ✅ Prueba 5: Eliminar Servicio

1. Crea un servicio de prueba
2. Haz clic en el botón rojo 🗑️ en la esquina
3. Confirma la eliminación
4. **Verifica**:
   - ✅ El servicio desaparece inmediatamente
   - ✅ El grid se ajusta automáticamente
   - ✅ No afecta a otros servicios

### ✅ Prueba 6: Persistencia

1. Agrega 2-3 servicios personalizados
2. Haz clic en "Guardar Cambios"
3. **Recarga la página** (F5)
4. Activa modo edición
5. **Verifica**:
   - ✅ Los servicios siguen ahí
   - ✅ Mantienen todas sus propiedades
   - ✅ Las imágenes siguen cargando

### ✅ Prueba 7: Imagen Inválida

1. Haz clic en "Agregar Servicio"
2. En URL de Imagen, ingresa una URL inválida: `https://ejemplo.com/no-existe.png`
3. Guarda el servicio
4. **Verifica**:
   - ✅ Muestra imagen de fallback automáticamente
   - ✅ No rompe el diseño

### ✅ Prueba 8: Modo No-Edición

1. Agrega 2-3 servicios personalizados
2. Guarda cambios
3. **Desactiva modo edición**
4. **Verifica**:
   - ✅ Los servicios personalizados se ven como los demás
   - ✅ NO aparece el botón "Agregar Servicio"
   - ✅ NO aparecen los botones de eliminar
   - ✅ Efecto hover funciona normalmente

### ✅ Prueba 9: Cargar Imagen Local ⭐ NUEVO

1. Haz clic en "Agregar Servicio"
2. Completa:
   - **Nombre**: "Servicio Premium"
   - **Descripción**: "Con imagen local"
3. En la sección de imagen:
   - **NO** ingreses una URL
   - Haz clic en **"Seleccionar imagen"**
   - Selecciona una imagen JPG o PNG desde tu dispositivo
4. **Verifica mientras cargas**:
   - ✅ El botón cambia a verde con ✓ y muestra el nombre del archivo
   - ✅ Aparece una **vista previa** con:
     - Miniatura de la imagen
     - Nombre del archivo
     - Tamaño en KB
     - Tipo de archivo
   - ✅ El campo de URL se **deshabilita** automáticamente
   - ✅ Aparece botón rojo ❌ para quitar la imagen
   - ✅ La **vista previa final** muestra la imagen correctamente
5. Haz clic en "Guardar Servicio"
6. **Verifica**:
   - ✅ El servicio aparece con la imagen cargada
   - ✅ La imagen se muestra correctamente (está en base64)
7. Haz clic en "Guardar Cambios"
8. **Recarga la página** (F5)
9. Activa modo edición
10. **Verifica**:
    - ✅ La imagen local sigue ahí después de recargar
    - ✅ Se carga desde localStorage correctamente

### ✅ Prueba 10: Validación de Imagen Local

1. Haz clic en "Agregar Servicio"
2. Intenta cargar un archivo que **NO sea imagen** (ej: PDF, TXT)
3. **Verifica**:
   - ✅ Aparece alerta: "Por favor selecciona un archivo de imagen válido"
   - ✅ El archivo no se carga
4. Intenta cargar una imagen **muy grande** (>5MB)
5. **Verifica**:
   - ✅ Aparece alerta: "La imagen es muy grande. Por favor selecciona una imagen menor a 5MB"
   - ✅ El archivo no se carga

### ✅ Prueba 11: Cambiar entre URL y Archivo Local

1. Haz clic en "Agregar Servicio"
2. Ingresa una **URL de imagen**
3. **Verifica**:
   - ✅ Muestra vista previa de la URL
   - ✅ El botón "Seleccionar imagen" se **deshabilita**
4. Haz clic en el botón rojo ❌ para quitar la imagen
5. **Verifica**:
   - ✅ Se limpia la URL
   - ✅ El botón "Seleccionar imagen" se **habilita** nuevamente
6. Ahora haz clic en **"Seleccionar imagen"**
7. Carga un archivo local
8. **Verifica**:
   - ✅ Muestra vista previa del archivo local
   - ✅ El campo de URL se **deshabilita**
9. Haz clic en el botón rojo ❌ para quitar la imagen
10. **Verifica**:
    - ✅ Se limpia el archivo
    - ✅ El campo de URL se **habilita** nuevamente

## 🛠️ Componentes Creados

### 1. **AddServiceModal.tsx**
Modal con formulario completo para agregar servicios:
- ✅ Campos: Nombre, Descripción, Imagen, Características
- ✅ Vista previa en tiempo real
- ✅ Validación de campos obligatorios
- ✅ Botones: Guardar / Cancelar
- ✅ Diseño elegante con gradiente teal

### 2. **TemplateEditorContext (actualizado)**
Contexto actualizado con:
- ✅ Interface `CustomService`
- ✅ Función `addCustomService()`
- ✅ Función `removeCustomService()`
- ✅ Array `customServices` en `TemplateChanges`
- ✅ Carga desde localStorage al iniciar

### 3. **ServicesSection (actualizado)**
Sección actualizada con:
- ✅ Renderizado de servicios personalizados
- ✅ Botón "Agregar Servicio" (solo en modo edición)
- ✅ Botones de eliminar (solo en modo edición)
- ✅ Modal integrado
- ✅ Diseño consistente con servicios predeterminados

## 📊 Estructura de Datos

### CustomService Interface

```typescript
interface CustomService {
  id: string;              // Generado automáticamente
  name: string;            // Obligatorio
  description: string;     // Opcional
  imageUrl?: string;       // Opcional
  items: string[];         // Array de características
}
```

### Ejemplo de Servicio Guardado

```json
{
  "id": "service-1734567890-xyz123",
  "name": "Consultoría Financiera",
  "description": "Asesoramiento experto en gestión financiera",
  "imageUrl": "https://images.unsplash.com/photo-...",
  "items": [
    "Análisis de estados financieros",
    "Proyecciones de flujo de caja",
    "Optimización de costos"
  ]
}
```

## 🔧 LocalStorage

Los servicios personalizados se guardan en:
```
localStorage.getItem('template-changes')
```

Estructura:
```json
{
  "texts": {...},
  "images": {...},
  "customServices": [
    {
      "id": "service-...",
      "name": "...",
      "description": "...",
      "imageUrl": "...",
      "items": [...]
    }
  ]
}
```

## 🎨 Estilos y Clases

### Tarjeta de Servicio
- **Fondo**: `bg-gradient-to-br from-[#1a2c5b] to-[#2d4a8c]`
- **Bordes**: `rounded-2xl`
- **Sombra**: `shadow-xl`
- **Padding**: `p-8`
- **Color texto**: `text-white`
- **Hover**: `transform hover:scale-105 transition-all duration-300`

### Botón Agregar Servicio
- **Fondo**: `bg-gradient-to-br from-[#218089] to-[#134252]`
- **Borde**: `border-4 border-dashed border-white/30`
- **Min height**: `min-h-[300px]`
- **Cursor**: `cursor-pointer`

### Botón Eliminar
- **Fondo**: `bg-red-500 hover:bg-red-600`
- **Posición**: `absolute top-4 right-4`
- **Forma**: `rounded-full`
- **Tamaño**: `p-2`

## ✨ Características Adicionales

### 🖼️ Manejo de Imágenes
- **Fallback automático** si la imagen no carga
- **Vista previa** en el modal antes de guardar
- **Emoji por defecto** (📋) si no hay imagen

### 🎯 UX Mejorada
- **Vista previa en tiempo real** mientras escribes
- **Confirmación** antes de eliminar
- **Validación** de campos obligatorios
- **Reseteo automático** del formulario después de guardar
- **Botón "Agregar"** solo visible en modo edición

### 📱 Responsive
- **Grid adaptativo**: `md:grid-cols-3`
- **Modal responsivo**: `max-w-2xl` con scroll
- **Vista previa** se adapta al tamaño

## 🚀 Próximas Mejoras Sugeridas

1. **Editar servicios existentes** (actualmente solo agregar/eliminar)
2. **Reordenar servicios** con drag & drop
3. ~~**Subir imágenes** desde el dispositivo (no solo URL)~~ ✅ **¡COMPLETADO!**
4. **Categorías de servicios**
5. **Precios por servicio**
6. **Export/Import** de servicios en JSON

## 🎉 Resumen

El sistema de servicios personalizados está **100% funcional** con:
- ✅ Agregar servicios con modal elegante
- ✅ Eliminar servicios con confirmación
- ✅ Persistencia en localStorage (incluye imágenes base64)
- ✅ Diseño consistente con servicios predeterminados
- ✅ Solo visible en modo edición
- ✅ Vista previa en tiempo real
- ✅ Validación de campos obligatorios
- ✅ Manejo de imágenes con fallback automático
- ✅ **Carga de imágenes locales** (hasta 5MB) ⭐ NUEVO
- ✅ **Conversión automática a base64** para persistencia ⭐ NUEVO
- ✅ **Validación de tipo y tamaño** de archivo ⭐ NUEVO
- ✅ **Cambio dinámico** entre URL e imagen local ⭐ NUEVO
- ✅ Responsive y accesible

¡Listo para probar! 🎊