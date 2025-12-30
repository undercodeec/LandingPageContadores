# 📋 Product Requirements Document (PRD)

## **LandingPage.ec** - Plataforma de Landing Pages para Contadores

---

## 1. Resumen Ejecutivo

**Producto:** LandingPage.ec  
**Versión:** 0.1.0 (MVP)  
**Fecha:** 29 de Diciembre, 2024  
**Estado Actual:** MVP Funcional ✅

### Visión del Producto

LandingPage.ec es una plataforma SaaS diseñada para contadores y profesionales de la contabilidad en Ecuador y Latinoamérica. Permite crear landing pages profesionales de manera rápida y sin conocimientos técnicos, utilizando plantillas prediseñadas y un editor visual intuitivo.

### Propuesta de Valor

> **"Tu presencia digital profesional en minutos, no en días."**

- Plantillas diseñadas específicamente para el sector contable
- Editor drag-and-drop sin código
- Publicación automática con dominio incluido
- Asistente IA para optimizar contenido

---

## 2. Objetivos del Producto

### Objetivos de Negocio

| Objetivo | Métrica | Meta Q1 2025 |
|----------|---------|--------------|
| Adquisición de usuarios | Registros | 500 usuarios |
| Conversión a pago | Tasa de conversión | 15% |
| Retención | Sitios activos | 80% mensual |
| Ingresos | MRR | $2,500 USD |

### Objetivos del Usuario

1. **Rapidez**: Crear una landing page en menos de 30 minutos
2. **Profesionalismo**: Obtener un sitio con apariencia premium
3. **Simplicidad**: Sin necesidad de conocimientos técnicos
4. **Costo-efectividad**: Alternativa asequible a contratar un diseñador

---

## 3. Público Objetivo

### Persona Principal: "Carlos el Contador"

| Atributo | Descripción |
|----------|-------------|
| **Perfil** | Contador independiente o pequeña firma |
| **Edad** | 30-55 años |
| **Ubicación** | Ecuador, Colombia, Perú, México |
| **Problema** | Necesita presencia web pero no tiene tiempo ni conocimientos |
| **Presupuesto** | Dispuesto a pagar $50-150 USD por solución todo-en-uno |
| **Motivación** | Captar nuevos clientes y proyectar profesionalismo |

### Personas Secundarias

- **Estudios Contables** (2-10 empleados): Necesitan página corporativa
- **Asesores Tributarios**: Promocionar servicios especializados
- **Freelancers Contables**: Portfolio profesional rápido

---

## 4. Stack Tecnológico

```mermaid
flowchart TB
    subgraph Frontend["🖥️ Frontend"]
        A[React 18 + TypeScript]
        B[Vite 6.3]
        C[Tailwind CSS]
        D[shadcn/ui + Radix UI]
    end
    
    subgraph Backend["⚙️ Backend"]
        E[Node.js + Express]
        F[TypeScript]
        G[Archiver - ZIP]
    end
    
    subgraph Services["☁️ Servicios"]
        H[Supabase - PostgreSQL]
        I[Supabase - Auth]
        J[Supabase - Storage]
        K[OpenAI GPT-4o-mini]
    end
    
    subgraph Payments["💳 Pagos"]
        L[PagoPlux]
        M[PayPhone - Futuro]
    end
    
    Frontend --> Backend
    Backend --> Services
    Backend --> Payments
```

---

## 5. Arquitectura del Sistema

### Diagrama de Arquitectura

```mermaid
flowchart LR
    subgraph Client["Cliente"]
        U[Usuario] --> FE[React App]
    end
    
    subgraph Server["Servidor Express"]
        API[API REST]
        RENDER[Renderer HTML]
        ZIP[Archiver]
    end
    
    subgraph Storage["Supabase"]
        DB[(PostgreSQL)]
        AUTH[Auth]
        S3[Storage Buckets]
    end
    
    FE --> API
    API --> DB
    API --> RENDER
    RENDER --> ZIP
    ZIP --> S3
```

### Endpoints Principales

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/api/auth/register` | POST | Registro de usuarios |
| `/api/chat` | POST | Chat con IA |
| `/api/sites/save-content` | POST | Guardar cambios del editor |
| `/api/sites/:id/generate-build` | POST | Generar HTML estático |
| `/api/sites/:id/download-zip` | GET | Descargar build |
| `/api/payments/register` | POST | Registrar pago |

---

## 6. Funcionalidades

### 6.1 Funcionalidades Implementadas (MVP) ✅

#### Editor Visual

| Feature | Descripción | Estado |
|---------|-------------|--------|
| **5 Plantillas Premium** | Modern Minimalist, Corporate Elite, Executive Pro, Professional Classic, Trust Builder | ✅ |
| **Edición de Textos** | Click-to-edit en títulos, párrafos, botones | ✅ |
| **Edición de Imágenes** | Upload y cambio de imágenes | ✅ |
| **Personalización de Colores** | Selector de colores por sección | ✅ |
| **Drag & Drop Secciones** | Reordenar secciones | ✅ |
| **Eliminación de Secciones** | Ocultar secciones no deseadas | ✅ |

#### Sistema de Builds

| Feature | Descripción | Estado |
|---------|-------------|--------|
| **Generación HTML Estático** | Server-side rendering de plantillas | ✅ |
| **Empaquetado ZIP** | Build comprimido listo para hosting | ✅ |
| **Upload a Storage** | Almacenamiento en Supabase | ✅ |
| **Auto-Rebuild** | Regeneración automática en edición de sitio pagado | ✅ |

#### Autenticación y Perfiles

| Feature | Descripción | Estado |
|---------|-------------|--------|
| **Registro/Login** | Email + contraseña via Supabase Auth | ✅ |
| **Perfil de Usuario** | Datos básicos de negocio | ✅ |
| **Dashboard** | Panel con sitios del usuario | ✅ |

#### Asistente IA

| Feature | Descripción | Estado |
|---------|-------------|--------|
| **Chat Contextual** | Respuestas sobre contabilidad y la plataforma | ✅ |
| **Sugerencias de Contenido** | Ayuda para textos de landing page | ✅ |

---

### 6.2 Funcionalidades Pendientes

#### 🔴 Prioridad Alta (Crítico para Producción)

| Feature | Descripción | Impacto |
|---------|-------------|---------|
| **Integración de Pago Real** | Conectar PayPhone/PagoPlux con webhooks | Bloquea monetización |
| **Deploy Automático a VPS** | N8N + webhook que despliega build a hosting | Bloquea publicación |
| **Carga de Contenido Previo** | Pre-cargar `sites.content` al editar | UX crítica |
| **Dominios de Usuario** | Asignar subdominios `.landingpage.ec` | Valor core |

#### 🟡 Prioridad Media (Post-MVP)

| Feature | Descripción | Impacto |
|---------|-------------|---------|
| **Dominios Personalizados** | DNS dinámico para custom domains | Valor agregado premium |
| **Preview en Tiempo Real** | Vista previa antes de pagar | Aumentar conversiones |
| **Historial de Builds** | Versionado con rollback | Seguridad de datos |
| **Analytics Básicos** | Visitas, clicks en sitios publicados | Valor para clientes |

#### 🟢 Prioridad Baja (Futuro)

| Feature | Descripción | Impacto |
|---------|-------------|---------|
| **TypeScript Estricto en Backend** | `strict: true` | Calidad de código |
| **Optimización de Imágenes** | Comprimir antes de build | Performance |
| **Analytics en HTML** | GA4/GTM embebido | Métricas del cliente |
| **Multi-idioma** | Inglés y otros idiomas | Expansión mercado |

---

## 7. Modelo de Base de Datos

### Entidad-Relación

```mermaid
erDiagram
    PROFILES ||--o{ SITES : "owns"
    PROFILES ||--o{ PAYMENTS : "makes"
    TEMPLATES ||--o{ SITES : "uses"
    SITES ||--o{ ANALYTICS : "tracks"
    
    PROFILES {
        uuid id PK
        text email UK
        text full_name
        text business_name
        text phone
        timestamptz created_at
    }
    
    SITES {
        uuid id PK
        uuid user_id FK
        uuid template_id FK
        text name
        text domain UK
        text status
        jsonb content
        text build_url
        text payment_status
    }
    
    TEMPLATES {
        uuid id PK
        text name
        text slug UK
        text category
    }
    
    PAYMENTS {
        uuid id PK
        uuid user_id FK
        uuid site_id FK
        decimal amount
        text status
    }
```

### Estados del Sitio

| Estado | Descripción |
|--------|-------------|
| `draft` | En edición, no pagado |
| `build_ready` | Build generado, listo para deploy |
| `deploying` | En proceso de publicación |
| `published` | Sitio activo y accesible |
| `archived` | Sitio desactivado |

### Estados de Pago

| Estado | Descripción |
|--------|-------------|
| `pending` | Esperando pago |
| `paid` | Pago confirmado |
| `failed` | Pago fallido |
| `refunded` | Reembolsado |

---

## 8. Flujos de Usuario

### Flujo 1: Nuevo Sitio (Happy Path)

```mermaid
flowchart TD
    A[Usuario registrado] --> B[Selecciona plantilla]
    B --> C[Edita en editor visual]
    C --> D[Guarda cambios]
    D --> E{¿Continuar editando?}
    E -->|Sí| C
    E -->|No| F[Ir a Checkout]
    F --> G[Completa pago]
    G --> H[Build generado automáticamente]
    H --> I[Sitio publicado]
```

### Flujo 2: Editar Sitio Existente

```mermaid
flowchart TD
    A[Usuario va a 'Mis Sitios'] --> B[Click en 'Editar']
    B --> C[Editor carga contenido guardado]
    C --> D[Modifica y guarda]
    D --> E{¿Sitio pagado?}
    E -->|Sí| F[Auto-rebuild]
    E -->|No| G[Solo guarda draft]
    F --> H[Nuevo ZIP reemplaza anterior]
```

---

## 9. Métricas de Éxito

### KPIs del Producto

| Métrica | Descripción | Meta |
|---------|-------------|------|
| **Time to Value** | Tiempo desde registro hasta sitio publicado | < 30 min |
| **Tasa de Completación** | Usuarios que terminan el flujo | > 60% |
| **Satisfacción (NPS)** | Net Promoter Score | > 50 |
| **Churn Rate** | Cancelaciones mensuales | < 5% |

### KPIs Técnicos

| Métrica | Descripción | Meta |
|---------|-------------|------|
| **Build Time** | Tiempo de generación de HTML | < 10 seg |
| **Uptime** | Disponibilidad del servicio | 99.5% |
| **Page Load** | Tiempo de carga de landing publicada | < 2 seg |

---

## 10. Riesgos y Mitigaciones

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|--------------|---------|------------|
| Integración de pagos falla | Media | Alto | Tener 2 proveedores (PagoPlux + PayPhone) |
| Usuarios no terminan el flujo | Alta | Medio | A/B testing en onboarding |
| Sobrecarga del servidor | Baja | Alto | Rate limiting + cola de builds |
| Plagio de diseños | Media | Bajo | ToS claros + watermark en free tier |

---

## 11. Timeline Propuesto

```mermaid
gantt
    title Roadmap LandingPage.ec
    dateFormat YYYY-MM-DD
    
    section MVP Completado
    Editor Visual           :done, 2024-12-01, 2024-12-20
    Sistema de Builds       :done, 2024-12-15, 2024-12-28
    
    section Q1 2025
    Integración de Pagos    :active, 2025-01-01, 2025-01-15
    Deploy Automático       :2025-01-10, 2025-01-25
    Preview Tiempo Real     :2025-01-20, 2025-02-05
    Dominios Personalizados :2025-02-01, 2025-02-20
    
    section Q2 2025
    Analytics               :2025-03-01, 2025-03-20
    Historial de Builds     :2025-03-15, 2025-04-01
    Multi-idioma            :2025-04-01, 2025-04-20
```

---

## 12. Anexos

### A. Plantillas Disponibles

| Plantilla | Estilo | Audiencia Ideal |
|-----------|--------|-----------------|
| **Modern Minimalist** | Limpio, moderno | Freelancers jóvenes |
| **Corporate Elite** | Corporativo, serio | Estudios establecidos |
| **Executive Pro** | Ejecutivo, premium | Consultores senior |
| **Professional Classic** | Tradicional, confiable | Contadores conservadores |
| **Trust Builder** | Cercano, accesible | Nuevos emprendedores |

### B. Competencia

| Competidor | Pros | Contras |
|------------|------|---------|
| Wix | Conocido, flexible | Caro, complejo para el nicho |
| Squarespace | Diseños premium | No tiene enfoque para contadores |
| Diseñadores locales | Personalizado | Lento, costoso ($500+) |

### C. Referencias Técnicas

- [README_INSTALACION.md](file:///c:/Users/USUARIO/Desktop/Landing%20Page%20para%20Contadores/README_INSTALACION.md)
- [README_BUILDS.md](file:///c:/Users/USUARIO/Desktop/Landing%20Page%20para%20Contadores/README_BUILDS.md)
- [Figma Design](https://www.figma.com/design/xyOeXZ1EFXMNW798PdR4r0/Landing-Page-para-Contadores)

---

*Documento generado: 29 de Diciembre, 2024*  
*Versión PRD: 1.0*
