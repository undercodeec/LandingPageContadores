# Sistema de Drag & Drop para Secciones - Tipo Elementor Pro

## ✅ ¿Qué se ha implementado?

### 1. **Componente DraggableSection** (`/components/editor/DraggableSection.tsx`)
- Wrapper que convierte cualquier sección en arrastrable
- Maneja la lógica de drag & drop con `react-dnd`
- Muestra indicadores visuales cuando se arrastra
- Incluye un botón de arrastre morado "Arrastra para mover sección"

### 2. **CustomSectionsArea Actualizado** (`/components/editor/CustomSectionsArea.tsx`)
- Las secciones personalizadas ahora son arrastrables
- Función `moveSection` para reordenar secciones
- Usa `useCallback` para optimizar rendimiento

### 3. **Contexto de Drag & Drop** (`/contexts/DragDropContext.tsx`)
- Define los tipos de elementos arrastrables (SECTION, COLUMN, WIDGET)
- Proporciona una estructura para futuros drag & drop de columnas y widgets

## 🚀 Cómo Funciona

### Para Secciones Personalizadas (Ya Implementado)
1. **Crear sección**: Haz clic en "Agregar Sección Personalizada"
2. **Elegir layout**: Selecciona 1, 2, 3 o 4 columnas
3. **Arrastrar**: Haz clic en el botón morado "Arrastra para mover sección"
4. **Soltar**: Suelta en el lugar deseado - verás una línea púrpura

### Para Secciones Principales (Siguiente Paso)
Las secciones principales (Hero, Servicios, Sobre Nosotros, etc.) también pueden ser arrastrables.

## 📋 Próximos Pasos

### Opción 1: Modificar ProfessionalClassicTemplateEditable Completo
**Pros**:
- Control total del orden de secciones
- Más flexible y escalable

**Contras**:
- Requiere reescribir el componente principal
- Más complejo de implementar

### Opción 2: Enfoque Modular (Recomendado)
Crear componentes separados para cada sección y luego ensamblarlas dinámicamente:

```tsx
// Estructura propuesta:
<ProfessionalClassicTemplateEditable>
  <Navbar /> {/* Fija */}
  
  <ScrollContext.Provider>
    <SectionsContainer sections={sectionOrder} moveSection={moveSection}>
      <HeroSection />
      <QuickLinksSection />
      <ServicesSection />
      <AboutSection />
      <TaxLawsSection />
      <ContactSection />
      <CustomWidgets />
      <CustomSectionsArea />
    </SectionsContainer>
  </ScrollContext.Provider>
  
  <Footer /> {/* Fija */}
</ProfessionalClassicTemplateEditable>
```

## 🎯 Características Implementadas

✅ Drag & drop de secciones personalizadas
✅ Indicadores visuales (línea púrpura, texto "Soltar aquí")
✅ Botón de arrastre visible
✅ Animaciones suaves
✅ Borde punteado al arrastrar sobre una sección

## 🔧 Características Pendientes

⏳ Drag & drop de secciones principales
⏳ Drag & drop de columnas dentro de secciones
⏳ Drag & drop de widgets individuales
⏳ Auto-scroll cuando se arrastra cerca de los bordes
⏳ Guardar el orden de secciones en el estado del template

## 🛠️ Cómo Continuar

### Para Implementar Drag & Drop de Secciones Principales:

1. **Refactorizar cada sección** en componentes separados
2. **Crear un SectionsContainer** que gestione el orden
3. **Envolver cada sección** con `DraggableSection`
4. **Mantener navbar y footer** como secciones fijas

¿Quieres que continúe con la implementación completa?
