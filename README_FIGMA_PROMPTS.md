# 🎨 Prompts para Figma Make - Integración Backend

Este documento contiene los prompts para que Figma Make realice las modificaciones necesarias en el frontend para integrar con el backend de generación de builds.

---

## 📋 Resumen de Cambios

| Archivo | Cambio | Prioridad |
|---------|--------|-----------|
| **SitesPage.tsx** | Conectar con API getUserSites, mostrar sitios reales | Alta |
| **TemplateEditorPage.tsx** | Soporte para ?siteId, cargar sitio existente | Alta |
| **TemplateEditorWrapper.tsx** | Props existingSite y siteId | Alta |
| **TemplateEditorContext.tsx** | initialContent para cargar ediciones previas | Alta |

---

## 1️⃣ Prompt: Modificar SitesPage.tsx

```
CONTEXTO DEL PROYECTO EXISTENTE:
Tengo un proyecto de Landing Pages para Contadores en React + TypeScript + Vite.
YA EXISTE el archivo: src/components/dashboard/SitesPage.tsx
YA EXISTE el servicio: src/services/siteService.ts con funciones para API

RUTAS RELEVANTES QUE YA EXISTEN:
- /dashboard/sites → SitesPage (lista de sitios)
- /dashboard/templates/:id/edit → TemplateEditorPage (editor de plantilla)
- /checkout → CheckoutPage (facturación)

SERVICIOS DE API DISPONIBLES (en siteService.ts):
- getSiteContent(siteId) → Obtiene contenido de un sitio
- getUserSites(userId) → Obtiene lista de sitios del usuario
- generateBuild(siteId) → Genera HTML estático
- getDownloadZipUrl(siteId) → URL para descargar ZIP

---

TAREA: MODIFICAR SitesPage.tsx

CAMBIOS REQUERIDOS:

1. REEMPLAZAR mock data vacía por llamada real a la API:
   - Eliminar: const mockSites: any[] = [];
   - Agregar: useEffect que llame a getUserSites(userId) al montar
   - Manejar estados: loading, error, sites

2. AGREGAR estos imports:
   - import { useAuth } from '../../contexts/AuthContext';
   - import { getUserSites, getDownloadZipUrl, Site } from '../../services/siteService';
   - import { Download, Loader2 } from 'lucide-react';

3. INTERFACE Site que viene del backend:
   {
     id: string;
     user_id: string;
     name: string;
     template_id: string | null;
     status: 'draft' | 'build_ready' | 'deploying' | 'published' | 'archived';
     content: object; // Contiene content.templateName
     build_url: string | null;
     build_generated_at: string | null;
     updated_at: string;
     created_at: string;
   }

4. MAPEO DE ESTADOS (status → texto español):
   - 'draft' → "Borrador" (gris)
   - 'build_ready' → "Listo" (verde)
   - 'deploying' → "Publicando" (amarillo)
   - 'published' → "Publicado" (verde brillante)
   - 'archived' → "Archivado" (gris oscuro)

5. BOTÓN "Editar" - Cambiar navegación:
   to={`/dashboard/editor?siteId=${site.id}`}

6. AGREGAR botón "Descargar ZIP":
   - Solo visible si site.build_url o site.status === 'build_ready'
   - onClick abre: getDownloadZipUrl(site.id)
   - Icono: <Download />

7. ESTADO DE CARGA:
   Mientras se cargan los sitios, mostrar skeleton loaders o spinner

8. QUITAR campos que no existen en la respuesta del backend:
   - site.url → usar site.domain o site.custom_domain
   - site.visits → no existe aún
   - site.leads → no existe aún
   - site.template → usar (site.content as any)?.templateName

---

EJEMPLO DE IMPLEMENTACIÓN:

const { user } = useAuth();
const [sites, setSites] = useState<Site[]>([]);
const [isLoading, setIsLoading] = useState(true);
const [error, setError] = useState<string | null>(null);

useEffect(() => {
  const loadSites = async () => {
    if (!user?.id) return;
    
    setIsLoading(true);
    const result = await getUserSites(user.id);
    
    if (result.success && result.sites) {
      setSites(result.sites);
    } else {
      setError(result.error || 'Error al cargar sitios');
    }
    setIsLoading(false);
  };
  
  loadSites();
}, [user?.id]);

---

NOTAS:
- Mantener el diseño visual actual
- Mantener modal de confirmación de eliminación
- Mantener búsqueda y filtros
```

---

## 2️⃣ Prompt: Modificar TemplateEditorPage.tsx

```
CONTEXTO:
Tengo el archivo: src/components/dashboard/TemplateEditorPage.tsx
Necesito que pueda cargar un sitio existente para continuar editándolo.

ARCHIVO ACTUAL: El editor solo recibe templateType via location.state y carga una plantilla vacía.

---

TAREA: Agregar soporte para cargar sitio existente por siteId

CAMBIOS REQUERIDOS:

1. AGREGAR imports:
   - import { useSearchParams } from 'react-router-dom';
   - import { getSiteContent, Site } from '../../services/siteService';
   - import { useEffect, useState } from 'react';
   - import { Loader2 } from 'lucide-react';

2. AGREGAR estado y lógica para siteId:

   const [searchParams] = useSearchParams();
   const siteIdFromUrl = searchParams.get('siteId');
   const [existingSite, setExistingSite] = useState<Site | null>(null);
   const [isLoadingSite, setIsLoadingSite] = useState(!!siteIdFromUrl);

   useEffect(() => {
     const loadExistingSite = async () => {
       if (!siteIdFromUrl) return;
       
       setIsLoadingSite(true);
       const result = await getSiteContent(siteIdFromUrl);
       
       if (result.success && result.site) {
         setExistingSite(result.site);
       }
       setIsLoadingSite(false);
     };
     
     loadExistingSite();
   }, [siteIdFromUrl]);

3. MODIFICAR lógica de templateType:
   
   const templateType = existingSite 
     ? (existingSite.content as any)?.templateName 
     : (location.state?.templateType || 'professional-classic');

4. PASAR existingSite al TemplateEditorWrapper:
   
   <TemplateEditorWrapper 
     templateType={templateType} 
     templateName={templateName}
     existingSite={existingSite}
     siteId={siteIdFromUrl}
   >

5. MOSTRAR loading mientras carga:
   
   if (isLoadingSite) {
     return (
       <div className="min-h-screen bg-gray-100 flex items-center justify-center">
         <div className="text-center">
           <Loader2 className="w-10 h-10 animate-spin text-teal-600 mx-auto mb-4" />
           <p className="text-gray-600">Cargando tu sitio...</p>
         </div>
       </div>
     );
   }

---

FLUJO RESULTANTE:

Nuevo sitio:
/dashboard/templates/modern-minimalist/edit → Editor vacío

Sitio existente:
/dashboard/editor?siteId=xxx → Carga contenido → Editor con datos previos
```

---

## 3️⃣ Prompt: Modificar TemplateEditorWrapper.tsx

```
CONTEXTO:
Archivo: src/components/editor/TemplateEditorWrapper.tsx
Necesito que acepte props adicionales para sitios existentes.

CAMBIOS:

1. AGREGAR props:
   interface TemplateEditorWrapperProps {
     templateType: string;
     templateName: string;
     children: React.ReactNode;
     existingSite?: Site;  // NUEVO
     siteId?: string;       // NUEVO
   }

2. PASAR al TemplateEditorProvider:
   <TemplateEditorProvider 
     templateType={templateType} 
     templateName={templateName}
     initialContent={existingSite?.content}  // NUEVO
     existingSiteId={siteId}                  // NUEVO
   >
```

---

## 4️⃣ Prompt: Modificar TemplateEditorContext.tsx

```
CONTEXTO:
Archivo: src/contexts/TemplateEditorContext.tsx
Necesito que pueda recibir contenido inicial de un sitio existente.

CAMBIOS:

1. AGREGAR props al Provider:
   interface TemplateEditorProviderProps {
     // ... existentes
     initialContent?: any;    // NUEVO: contenido de sitio existente
     existingSiteId?: string; // NUEVO: ID del sitio para actualizar
   }

2. EN EL PROVIDER, inicializar changes con initialContent:
   
   const [changes, setChanges] = useState<TemplateChanges>(() => {
     if (initialContent) {
       return {
         ...getEmptyChanges(),
         ...initialContent,
       };
     }
     return getEmptyChanges();
   });

3. GUARDAR existingSiteId para usarlo en saveToDatabase:
   
   const [currentSiteId, setCurrentSiteId] = useState<string | null>(
     existingSiteId || sessionStorage.getItem('currentSiteId')
   );

4. En saveToDatabase, usar currentSiteId si existe (UPDATE en vez de INSERT)
```

---

## ✅ Ya implementado (NO modificar)

| Componente | Estado |
|------------|--------|
| siteService.ts | ✅ saveSiteContent, getSiteContent, generateBuild |
| CheckoutPage.tsx | ✅ Botón DEV para simular pago |
| server/renderer/ | ✅ Generación de HTML estático |
| server/buildEndpoints.ts | ✅ Endpoints de API |

---

## 🔧 Backend pendiente (yo lo implemento)

| Tarea | Descripción |
|-------|-------------|
| GET /api/sites/user/:userId | Lista sitios del usuario |
| Ruta Storage | builds/{userId}/{siteId}/ |
| DELETE /api/sites/:siteId | Eliminar sitio |

---

*Última actualización: 28/12/2024*

---

## 5️⃣ Prompt: Botón DEV en CheckoutPage.tsx (Simular Pago)

```
CONTEXTO:
Archivo: src/components/checkout/CheckoutPage.tsx
Esta página ya existe y maneja el checkout/facturación.
Necesito agregar un botón de DESARROLLO que solo aparece en modo dev.

PROPÓSITO DEL BOTÓN:
- Simular un pago exitoso SIN procesar pago real
- Generar el build HTML estático
- Mostrar URL de descarga del ZIP
- Solo visible en modo desarrollo (import.meta.env.DEV)

---

CÓDIGO A AGREGAR:

1. IMPORTS (agregar al inicio):

import { generateBuild, getDownloadZipUrl } from '../../services/siteService';

2. ESTADOS (agregar junto a otros useState):

// DEV: Estados para prueba de build
const isDev = import.meta.env.DEV || import.meta.env.MODE === 'development';
const [devBuildProgress, setDevBuildProgress] = useState<'idle' | 'building' | 'success' | 'error'>('idle');

3. FUNCIÓN handleDevBuild (agregar antes del return):

// 🧪 Función DEV: Simular pago y generar build
const handleDevBuild = async () => {
  console.log('🧪 [DEV] Simulando pago y generando build...');
  setDevBuildProgress('building');

  const siteId = sessionStorage.getItem('currentSiteId');
  
  if (!siteId) {
    console.error('❌ [DEV] No hay siteId. El usuario debe guardar cambios primero.');
    alert('⚠️ [DEV] Primero ve al editor, haz cambios y presiona "Guardar Cambios".');
    setDevBuildProgress('error');
    return;
  }

  console.log('🧪 [DEV] siteId encontrado:', siteId);
  console.log('💳 [DEV] Simulando pago... (omitido)');
  console.log('🏗️ [DEV] Generando build...');
  
  const buildResult = await generateBuild(siteId);
  
  if (buildResult.success) {
    setDevBuildProgress('success');
    console.log('✅ [DEV] Build generado:', buildResult.buildUrl);
    console.log('📦 [DEV] Archivos:', buildResult.files);
    
    const downloadUrl = getDownloadZipUrl(siteId);
    alert(
      `🧪 [DEV] Build generado exitosamente!\n\n` +
      `siteId: ${siteId}\n` +
      `buildUrl: ${buildResult.buildUrl || 'N/A'}\n\n` +
      `Descarga ZIP: ${downloadUrl}\n\n` +
      `Revisa la consola del servidor para más detalles.`
    );
  } else {
    setDevBuildProgress('error');
    console.error('❌ [DEV] Error:', buildResult.error);
    alert(`❌ [DEV] Error generando build:\n${buildResult.error}`);
  }
};

4. JSX DEL BOTÓN (agregar DESPUÉS del botón "Procesar Pago Seguro"):

{/* 🧪 BOTÓN DEV - Solo visible en desarrollo */}
{isDev && (
  <div className="mt-4 p-4 bg-yellow-50 border-2 border-dashed border-yellow-400 rounded-lg">
    <p className="text-xs text-yellow-700 mb-3 font-semibold">🧪 MODO DESARROLLO</p>
    <button
      onClick={handleDevBuild}
      disabled={devBuildProgress === 'building'}
      className={`w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold transition-all ${
        devBuildProgress === 'building'
          ? 'bg-yellow-300 text-yellow-800 cursor-wait'
          : devBuildProgress === 'success'
          ? 'bg-green-500 text-white'
          : devBuildProgress === 'error'
          ? 'bg-red-500 text-white hover:bg-red-600'
          : 'bg-purple-600 text-white hover:bg-purple-700 hover:shadow-lg'
      }`}
    >
      {devBuildProgress === 'building' ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          Generando Build...
        </>
      ) : devBuildProgress === 'success' ? (
        <>
          <Check className="w-5 h-5" />
          Build Generado!
        </>
      ) : devBuildProgress === 'error' ? (
        <>
          <AlertCircle className="w-5 h-5" />
          Error - Reintentar
        </>
      ) : (
        <>
          🧪 DEV: Simular Pago y Generar Build
        </>
      )}
    </button>
    <p className="text-xs text-yellow-600 mt-2 text-center">
      Omite el pago real y genera el HTML estático directamente
    </p>
  </div>
)}

---

UBICACIÓN EXACTA EN EL JSX:

Después de:
  <div className="text-center text-sm text-gray-500">
    <Lock className="inline w-4 h-4 mr-1" />
    Tu información está protegida con cifrado SSL de 256 bits
  </div>

Y antes de:
  </div> <!-- cierre del Left Column -->

---

NOTAS:
- El botón NO aparece en producción (solo cuando isDev es true)
- Requiere que el usuario haya guardado cambios antes (sessionStorage.currentSiteId)
- Llama al endpoint POST /api/sites/:siteId/generate-build
```
