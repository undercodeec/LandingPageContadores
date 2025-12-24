# 💻 Ejemplos de Código para Backend (Supabase)

## 🎯 Ejemplos Prácticos de Implementación

Este documento contiene **código funcional** que puedes copiar y adaptar para tu backend.

---

## 1️⃣ Endpoint: Guardar Cambios

### Opción A: Supabase Edge Function (Deno)

```typescript
// supabase/functions/save-template-changes/index.ts

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // Crear cliente de Supabase
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: {
          headers: { Authorization: req.headers.get('Authorization')! },
        },
      }
    );

    // Verificar autenticación
    const {
      data: { user },
      error: authError,
    } = await supabaseClient.auth.getUser();

    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: 'No autorizado' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Obtener datos del request
    const { templateId, changes } = await req.json();

    if (!templateId || !changes) {
      return new Response(
        JSON.stringify({ error: 'templateId y changes son requeridos' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // 1. Verificar que el usuario tenga permisos sobre esta plantilla
    const { data: template, error: templateError } = await supabaseClient
      .from('templates')
      .select('user_id')
      .eq('id', templateId)
      .single();

    if (templateError || !template || template.user_id !== user.id) {
      return new Response(
        JSON.stringify({ error: 'No tienes permisos para editar esta plantilla' }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // 2. Procesar imágenes (si hay archivos, subirlos a Storage)
    const processedChanges = { ...changes };
    
    if (changes.images) {
      for (const [id, imageData] of Object.entries(changes.images)) {
        if (imageData.file) {
          // Aquí deberías subir el archivo a Supabase Storage
          // Por ahora solo guardamos la URL
          console.log('TODO: Subir imagen a Storage', id);
        }
      }
    }

    // 3. Guardar en template_versions
    const { data: version, error: versionError } = await supabaseClient
      .from('template_versions')
      .insert({
        template_id: templateId,
        user_id: user.id,
        changes: processedChanges,
        created_at: new Date().toISOString(),
        is_published: false
      })
      .select()
      .single();

    if (versionError) {
      throw versionError;
    }

    // 4. Actualizar updated_at en la tabla templates
    await supabaseClient
      .from('templates')
      .update({ updated_at: new Date().toISOString() })
      .eq('id', templateId);

    // Respuesta exitosa
    return new Response(
      JSON.stringify({
        success: true,
        message: 'Cambios guardados exitosamente',
        templateVersionId: version.id,
        savedAt: version.created_at
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
```

### Opción B: Node.js + Express

```typescript
// routes/templates.ts

import { Router } from 'express';
import { createClient } from '@supabase/supabase-js';

const router = Router();

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // ⚠️ Service role para operaciones admin
);

router.post('/save', async (req, res) => {
  try {
    // 1. Verificar autenticación
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: 'No autorizado' });
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return res.status(401).json({ error: 'Token inválido' });
    }

    // 2. Obtener datos del body
    const { templateId, changes } = req.body;

    if (!templateId || !changes) {
      return res.status(400).json({ 
        error: 'templateId y changes son requeridos' 
      });
    }

    // 3. Verificar permisos
    const { data: template, error: templateError } = await supabase
      .from('templates')
      .select('user_id')
      .eq('id', templateId)
      .single();

    if (templateError || !template || template.user_id !== user.id) {
      return res.status(403).json({ 
        error: 'No tienes permisos para editar esta plantilla' 
      });
    }

    // 4. Procesar y subir imágenes a Storage
    const processedChanges = await processImages(changes, user.id);

    // 5. Guardar versión
    const { data: version, error: versionError } = await supabase
      .from('template_versions')
      .insert({
        template_id: templateId,
        user_id: user.id,
        changes: processedChanges,
        is_published: false
      })
      .select()
      .single();

    if (versionError) throw versionError;

    // 6. Actualizar timestamp de la plantilla
    await supabase
      .from('templates')
      .update({ updated_at: new Date().toISOString() })
      .eq('id', templateId);

    // Respuesta exitosa
    res.json({
      success: true,
      message: 'Cambios guardados exitosamente',
      templateVersionId: version.id,
      savedAt: version.created_at
    });

  } catch (error) {
    console.error('Error al guardar:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Función auxiliar para procesar imágenes
async function processImages(changes: any, userId: string) {
  const processed = { ...changes };
  
  if (changes.images) {
    for (const [id, imageData] of Object.entries(changes.images as any)) {
      if (imageData.file) {
        // Subir a Supabase Storage
        const fileName = `${userId}/${Date.now()}_${id}.jpg`;
        const { data, error } = await supabase.storage
          .from('template-images')
          .upload(fileName, imageData.file);

        if (!error && data) {
          // Obtener URL pública
          const { data: urlData } = supabase.storage
            .from('template-images')
            .getPublicUrl(fileName);
          
          processed.images[id].url = urlData.publicUrl;
          delete processed.images[id].file; // Remover el archivo del JSON
        }
      }
    }
  }
  
  return processed;
}

export default router;
```

---

## 2️⃣ Endpoint: Publicar Sitio

### Opción A: Supabase Edge Function

```typescript
// supabase/functions/publish-site/index.ts

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: {
          headers: { Authorization: req.headers.get('Authorization')! },
        },
      }
    );

    const {
      data: { user },
      error: authError,
    } = await supabaseClient.auth.getUser();

    if (authError || !user) {
      return new Response(
        JSON.stringify({ error: 'No autorizado' }),
        { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { templateId, changes, publishConfig } = await req.json();

    // 1. Validar disponibilidad del dominio
    const { data: existingDomain } = await supabaseClient
      .from('published_sites')
      .select('id')
      .eq('domain', publishConfig.domain)
      .eq('is_active', true)
      .single();

    if (existingDomain) {
      return new Response(
        JSON.stringify({ error: 'El dominio ya está en uso' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // 2. Generar HTML estático
    const html = await generateStaticHTML(changes, publishConfig);

    // 3. Desplegar en Netlify/Vercel (simulado)
    const deploymentId = await deployToNetlify(html, publishConfig.domain);

    // 4. Guardar en base de datos
    const { data: publishedSite, error: publishError } = await supabaseClient
      .from('published_sites')
      .insert({
        template_id: templateId,
        user_id: user.id,
        domain_type: publishConfig.domainType,
        domain: publishConfig.domain,
        custom_domain: publishConfig.customDomain,
        business_name: publishConfig.businessName,
        emails: publishConfig.emails,
        deployment_id: deploymentId,
        site_url: `https://${publishConfig.domain}`,
        is_active: true
      })
      .select()
      .single();

    if (publishError) throw publishError;

    // 5. Crear correos corporativos (integración con servicio de email)
    const emailsCreated = await createCorporateEmails(
      publishConfig.emails,
      publishConfig.domain
    );

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Sitio publicado exitosamente',
        siteUrl: `https://${publishConfig.domain}`,
        emailsCreated,
        deploymentId,
        publishedAt: publishedSite.published_at
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

// Función auxiliar: Generar HTML estático
async function generateStaticHTML(changes: any, config: any): Promise<string> {
  // TODO: Implementar generador de HTML
  // Debe aplicar todos los changes al template base y retornar HTML completo
  
  let html = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${config.businessName}</title>
      <script src="https://cdn.tailwindcss.com"></script>
    </head>
    <body>
      <!-- Aquí va el HTML generado aplicando todos los changes -->
    </body>
    </html>
  `;
  
  return html;
}

// Función auxiliar: Deploy a Netlify
async function deployToNetlify(html: string, domain: string): Promise<string> {
  // TODO: Implementar deployment real a Netlify
  const response = await fetch('https://api.netlify.com/api/v1/sites', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${Deno.env.get('NETLIFY_TOKEN')}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      name: domain.split('.')[0],
      custom_domain: domain,
      // ... resto de configuración
    })
  });
  
  const data = await response.json();
  return data.id;
}

// Función auxiliar: Crear correos corporativos
async function createCorporateEmails(emails: string[], domain: string): Promise<string[]> {
  // TODO: Integración con servicio de email (Zoho, Google Workspace, etc.)
  console.log('Creando emails:', emails, 'para dominio:', domain);
  return emails;
}
```

---

## 3️⃣ Migración SQL (Supabase)

```sql
-- Crear extensión UUID si no existe
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tabla: templates (plantillas base)
CREATE TABLE templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  template_type VARCHAR(50) NOT NULL, -- 'modern-minimalist', 'corporate', etc.
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tabla: template_versions (versiones guardadas con cambios)
CREATE TABLE template_versions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  template_id UUID NOT NULL REFERENCES templates(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  changes JSONB NOT NULL, -- Todo el objeto TemplateChanges
  is_published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabla: published_sites (sitios publicados)
CREATE TABLE published_sites (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  template_id UUID NOT NULL REFERENCES templates(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  domain_type VARCHAR(20) NOT NULL CHECK (domain_type IN ('subdomain', 'custom')),
  domain VARCHAR(255) NOT NULL UNIQUE,
  custom_domain VARCHAR(255),
  business_name VARCHAR(255) NOT NULL,
  emails TEXT[], -- Array de correos corporativos
  deployment_id VARCHAR(255), -- ID del deployment (Netlify/Vercel)
  site_url TEXT NOT NULL,
  published_at TIMESTAMP DEFAULT NOW(),
  is_active BOOLEAN DEFAULT TRUE
);

-- Índices para mejorar rendimiento
CREATE INDEX idx_template_versions_template_id ON template_versions(template_id);
CREATE INDEX idx_template_versions_user_id ON template_versions(user_id);
CREATE INDEX idx_published_sites_user_id ON published_sites(user_id);
CREATE INDEX idx_published_sites_domain ON published_sites(domain);

-- Row Level Security (RLS) Policies

-- Templates: Los usuarios solo ven sus propias plantillas
ALTER TABLE templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own templates"
ON templates FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own templates"
ON templates FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own templates"
ON templates FOR UPDATE
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own templates"
ON templates FOR DELETE
USING (auth.uid() = user_id);

-- Template Versions: Los usuarios solo ven sus propias versiones
ALTER TABLE template_versions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own versions"
ON template_versions FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own versions"
ON template_versions FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Published Sites: Los usuarios solo ven sus propios sitios
ALTER TABLE published_sites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own sites"
ON published_sites FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own sites"
ON published_sites FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own sites"
ON published_sites FOR UPDATE
USING (auth.uid() = user_id);
```

---

## 4️⃣ Storage Bucket (Para imágenes)

```sql
-- Crear bucket para imágenes de plantillas
INSERT INTO storage.buckets (id, name, public)
VALUES ('template-images', 'template-images', true);

-- Policy: Los usuarios pueden subir imágenes a su carpeta
CREATE POLICY "Users can upload images to own folder"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'template-images' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- Policy: Cualquiera puede ver imágenes públicas
CREATE POLICY "Anyone can view public images"
ON storage.objects FOR SELECT
USING (bucket_id = 'template-images');
```

---

## 5️⃣ Ejemplo de Integración en el Frontend

Una vez implementado el backend, modifica el frontend así:

```typescript
// contexts/TemplateEditorContext.tsx

const saveChanges = async () => {
  try {
    // 1. Obtener token de Supabase
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) throw new Error('No hay sesión activa');

    // 2. Llamar al endpoint
    const response = await fetch('https://tu-proyecto.supabase.co/functions/v1/save-template-changes', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${session.access_token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        templateId: 'plantilla_uuid', // Obtener del state o props
        changes: changes
      })
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Error al guardar');
    }

    const result = await response.json();
    console.log('✅ Guardado exitoso:', result);
    
    // 3. Navegar a preview
    navigate('/preview-template');
    
  } catch (error) {
    console.error('❌ Error al guardar:', error);
    alert('Error al guardar los cambios');
  }
};
```

---

## 📚 Recursos Útiles

- [Supabase Edge Functions](https://supabase.com/docs/guides/functions)
- [Supabase Storage](https://supabase.com/docs/guides/storage)
- [Netlify Deploy API](https://docs.netlify.com/api/get-started/)
- [Vercel Deploy API](https://vercel.com/docs/rest-api)

---

**Fecha:** 23 de Diciembre, 2024  
**Proyecto:** LandingPage.ec
