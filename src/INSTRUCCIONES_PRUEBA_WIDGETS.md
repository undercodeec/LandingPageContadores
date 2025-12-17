# 🧪 Instrucciones para Probar el Sistema de Widgets Dinámicos

## ✅ Sistema Completamente Implementado

### 🎯 Cómo Probar

1. **Abrir la aplicación** en tu navegador
2. **Activar modo edición** con el toggle del toolbar superior
3. **Verás un panel morado en la esquina inferior derecha** que muestra widgets activos (Debug Panel)

### 📝 Prueba 1: Agregar Texto

1. Pasa el mouse sobre **"Ese es nuestro trabajo"** (hero-subtitle)
2. Aparece una barra flotante arriba con botones **"Agregar"** y **"Eliminar"**
3. Haz clic en **"Agregar"**
4. Aparece un menú con opciones: **Texto | Imagen | Video**
5. Haz clic en **"Texto"**
6. **Resultado Esperado**:
   - Se crea un nuevo widget de texto
   - Aparece **ARRIBA** de "Ese es nuestro trabajo"
   - El texto dice "Nuevo texto - Haz doble clic para editar"
   - Puedes hacer doble clic para editarlo
   - El panel de debug muestra 1 widget activo

### 🖼️ Prueba 2: Agregar Imagen

1. Pasa el mouse sobre **"No tiene que enfrentar sus impuestos solo."** (hero-title)
2. Haz clic en **"Agregar" → "Imagen"**
3. **Resultado Esperado**:
   - Se crea una imagen **ARRIBA** del título
   - La imagen por defecto es de Unsplash
   - Puedes hacer clic para cambiarla
   - El panel de debug muestra 2 widgets activos

### 🔘 Prueba 3: Agregar Botón

1. Pasa el mouse sobre el botón naranja **"AGENDAR UNA CONSULTA"**
2. Verás un botón especial que dice **"Agregar Botón"** (no menú desplegable)
3. Haz clic en **"Agregar Botón"**
4. **Resultado Esperado**:
   - Se crea un nuevo botón **ARRIBA** del botón existente
   - El botón es del mismo color teal (#218089)
   - Dice "Nuevo Botón"
   - Puedes editarlo

### 🗑️ Prueba 4: Eliminar Widget

1. Pasa el mouse sobre un widget que agregaste
2. Haz clic en **"Eliminar"**
3. Aparece confirmación: **"¿Confirmar? Sí | No"**
4. Haz clic en **"Sí"**
5. **Resultado Esperado**:
   - El widget desaparece
   - El contador en el toolbar se actualiza
   - El panel de debug se actualiza

### 💾 Prueba 5: Guardar y Persistir

1. Agrega 2-3 widgets diferentes
2. Haz clic en **"Guardar Cambios"** en el toolbar
3. **Recarga la página** (F5)
4. Activa modo edición nuevamente
5. **Resultado Esperado**:
   - Todos los widgets que agregaste siguen ahí
   - Están en la misma posición
   - Se pueden seguir editando

### 🔍 Debugging

#### Console Logs

Abre la consola del navegador (F12) y verás:

```
➕ Agregando widget: {
  type: "text",
  content: "Nuevo texto - Haz doble clic para editar",
  insertAfter: "hero-subtitle"
}

🎨 WidgetRenderer para "hero-subtitle": [
  { id: "widget-1234...", type: "text", ... }
]
```

#### Panel de Debug

El panel morado en la esquina inferior derecha muestra:
- **Número total de widgets** activos
- **ID de cada widget** (primeros 16 caracteres)
- **Tipo** (TEXT, IMAGE, VIDEO, BUTTON)
- **Contenido** (primeros 30 caracteres)
- **insertAfter** (ID del elemento después del cual se inserta)

### 🐛 Solución de Problemas

#### ❌ "El widget no aparece"

**Verificar:**
1. ¿El console.log muestra "➕ Agregando widget"?
   - ✅ Sí → El widget se está creando
   - ❌ No → El botón Agregar no está funcionando

2. ¿El console.log muestra "🎨 WidgetRenderer para..."?
   - ✅ Sí → El widget se está renderizando
   - ❌ No → El WidgetRenderer no lo encuentra

3. ¿El panel de debug muestra el widget?
   - ✅ Sí → El widget está en el estado
   - ❌ No → El widget no se agregó al estado

#### ❌ "El widget aparece en el lugar equivocado"

**Verificar:**
1. En el console.log "➕ Agregando widget", verifica el campo `insertAfter`
2. Debe coincidir con el ID del elemento sobre el cual hiciste hover
3. Ejemplo: Si pasaste el mouse sobre "Ese es nuestro trabajo", `insertAfter` debe ser `"hero-subtitle"`

#### ❌ "El widget no se guarda"

**Verificar:**
1. ¿Hiciste clic en "Guardar Cambios"?
2. Abre localStorage en DevTools → Application → Local Storage
3. Busca `template-changes`
4. Debe contener un array `widgets` con tus widgets

### 📍 Elementos de Prueba en HeroSection

| Elemento | ID | Tipo | Ubicación |
|----------|----|----|-----------|
| "No tiene que enfrentar..." | `hero-title` | Texto | Título principal |
| "Ese es nuestro trabajo." | `hero-subtitle` | Texto | Subtítulo |
| "AGENDAR UNA CONSULTA" | `hero-cta-button` | Botón | Botón naranja |
| "¿Tiene preguntas?..." | `hero-contact-text` | Texto | Texto de contacto |
| Imagen de fondo | `hero-background` | Imagen | Fondo de sección |

### 📍 Elementos de Prueba en AboutSection

| Elemento | ID | Tipo | Ubicación |
|----------|----|----|-----------|
| "Goldline & Company..." | `about-title` | Texto | Título About |
| "Hemos sido su socio..." | `about-description-1` | Texto | Primera descripción |
| "Nuestra misión..." | `about-description-2` | Texto | Segunda descripción |
| Imagen de oficina | `about-image` | Imagen | Imagen lateral |

### ✅ Criterios de Éxito

El sistema funciona correctamente si:

- [x] Los widgets se crean al hacer clic en "Agregar"
- [x] Los widgets aparecen **ARRIBA** del elemento desde donde se agregaron
- [x] Los widgets son **editables** (doble clic en textos, clic en imágenes, etc.)
- [x] Los widgets se pueden **eliminar** con confirmación
- [x] Los widgets se **guardan** en localStorage
- [x] Los widgets **persisten** después de recargar
- [x] Los **botones agregan botones directamente** sin menú
- [x] Los **textos/imágenes muestran menú** con opciones
- [x] El **contador del toolbar** se actualiza correctamente
- [x] El **panel de debug** muestra la información correcta

### 🎨 Flujo Visual Esperado

```
┌─────────────────────────────────────────┐
│   Panel de Debug (esquina inferior →)   │
│   🐛 Debug: Widgets Activos [2]         │
│   • TEXT: "Nuevo texto..." (hero-title) │
│   • IMAGE: "https://..." (hero-subtitle)│
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  [+ Agregar] [🗑️ Eliminar]  ← Hover     │
└─────────────────────────────────────────┘
┌─────────────────────────────────────────┐
│  NUEVO WIDGET (recién agregado)         │  ← Aparece aquí
└─────────────────────────────────────────┘
┌─────────────────────────────────────────┐
│  Elemento Original (con hover activo)   │  ← Desde aquí se agregó
└─────────────────────────────────────────┘
```

### 🚀 Próximos Pasos

Si todo funciona correctamente:

1. ✅ Probar en diferentes secciones (About, Services, Contact)
2. ✅ Agregar múltiples widgets en el mismo elemento
3. ✅ Probar el orden de renderizado (primer widget arriba, segundo más arriba, etc.)
4. ✅ Probar editar widgets agregados
5. ✅ Probar eliminar y volver a agregar
6. ✅ Probar guardar, recargar y verificar persistencia

### 💡 Notas Importantes

- **Los widgets se insertan en orden de creación** (primero creado = más cercano al elemento original)
- **Los widgets pueden tener sus propios widgets** (puedes agregar un texto arriba de un widget de texto)
- **Los widgets eliminados se trackean** en `deletedElements` para no volverlos a mostrar
- **El panel de debug es temporal** y se puede remover después de las pruebas
