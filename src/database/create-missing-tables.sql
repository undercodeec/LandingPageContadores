-- ============================================
-- TABLAS FALTANTES PARA MVP
-- LandingPage.ec - Ejecutar en Supabase SQL Editor
-- ============================================

-- ============================================
-- 1. TABLA: template_versions
-- Historial de versiones/ediciones de plantillas
-- ============================================

CREATE TABLE IF NOT EXISTS public.template_versions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Referencia a landing_page (plantilla base)
    landing_page_id UUID REFERENCES public.landing_pages(id) ON DELETE CASCADE,
    
    -- Usuario dueño
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    
    -- Contenido de los cambios aplicados (JSONB flexible)
    changes JSONB NOT NULL DEFAULT '{}'::jsonb,
    
    -- Nombre de la versión (opcional, para identificar)
    version_name TEXT,
    
    -- ¿Esta versión está publicada?
    is_published BOOLEAN DEFAULT FALSE,
    
    -- Timestamps
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_template_versions_user_id 
    ON public.template_versions(user_id);
CREATE INDEX IF NOT EXISTS idx_template_versions_landing_page_id 
    ON public.template_versions(landing_page_id);
CREATE INDEX IF NOT EXISTS idx_template_versions_is_published 
    ON public.template_versions(is_published);

-- Habilitar RLS
ALTER TABLE public.template_versions ENABLE ROW LEVEL SECURITY;

-- Políticas RLS
CREATE POLICY "users_select_own_versions"
    ON public.template_versions
    FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "users_insert_own_versions"
    ON public.template_versions
    FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "users_update_own_versions"
    ON public.template_versions
    FOR UPDATE
    TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "users_delete_own_versions"
    ON public.template_versions
    FOR DELETE
    TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "service_role_all_versions"
    ON public.template_versions
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- Trigger para updated_at
CREATE TRIGGER set_template_versions_updated_at
    BEFORE UPDATE ON public.template_versions
    FOR EACH ROW
    EXECUTE FUNCTION public.set_updated_at();


-- ============================================
-- 2. TABLA: published_sites
-- Sitios web publicados/desplegados
-- ============================================

CREATE TABLE IF NOT EXISTS public.published_sites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Referencia a la versión de plantilla publicada
    template_version_id UUID REFERENCES public.template_versions(id) ON DELETE SET NULL,
    
    -- Usuario dueño
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    
    -- Tipo de dominio: 'subdomain' o 'custom'
    domain_type VARCHAR(20) NOT NULL CHECK (domain_type IN ('subdomain', 'custom')),
    
    -- Dominio asignado (ej: micontador.landingpage.ec)
    domain VARCHAR(255) UNIQUE NOT NULL,
    
    -- Dominio personalizado si aplica
    custom_domain VARCHAR(255),
    
    -- Nombre del negocio
    business_name VARCHAR(255) NOT NULL,
    
    -- Emails corporativos creados (array)
    emails TEXT[] DEFAULT '{}',
    
    -- ID del deployment en el servicio (Netlify, Vercel, etc.)
    deployment_id VARCHAR(255),
    
    -- URL pública del sitio
    site_url TEXT NOT NULL,
    
    -- Estado del sitio
    is_active BOOLEAN DEFAULT TRUE,
    
    -- Timestamps
    published_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_published_sites_user_id 
    ON public.published_sites(user_id);
CREATE INDEX IF NOT EXISTS idx_published_sites_domain 
    ON public.published_sites(domain);
CREATE INDEX IF NOT EXISTS idx_published_sites_is_active 
    ON public.published_sites(is_active);

-- Habilitar RLS
ALTER TABLE public.published_sites ENABLE ROW LEVEL SECURITY;

-- Políticas RLS
CREATE POLICY "users_select_own_sites"
    ON public.published_sites
    FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "users_insert_own_sites"
    ON public.published_sites
    FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "users_update_own_sites"
    ON public.published_sites
    FOR UPDATE
    TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "users_delete_own_sites"
    ON public.published_sites
    FOR DELETE
    TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "service_role_all_sites"
    ON public.published_sites
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- Trigger para updated_at
CREATE TRIGGER set_published_sites_updated_at
    BEFORE UPDATE ON public.published_sites
    FOR EACH ROW
    EXECUTE FUNCTION public.set_updated_at();


-- ============================================
-- 3. TABLA: subscriptions (OPCIONAL)
-- Suscripciones activas de usuarios
-- Útil para verificar acceso a funcionalidades
-- ============================================

CREATE TABLE IF NOT EXISTS public.subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Usuario
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    
    -- Plan: express, premium, custom
    plan_type VARCHAR(50) NOT NULL CHECK (plan_type IN ('express', 'premium', 'custom', 'free')),
    
    -- Estado de la suscripción
    status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'cancelled', 'expired', 'pending')),
    
    -- IDs de pasarelas de pago
    stripe_subscription_id VARCHAR(255),
    stripe_customer_id VARCHAR(255),
    payphone_transaction_id VARCHAR(255),
    
    -- Precio pagado
    amount DECIMAL(10, 2),
    currency VARCHAR(10) DEFAULT 'USD',
    
    -- Fechas
    start_date TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    end_date TIMESTAMPTZ,
    cancelled_at TIMESTAMPTZ,
    
    -- Metadata adicional
    metadata JSONB DEFAULT '{}'::jsonb,
    
    -- Timestamps
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Índices
CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id 
    ON public.subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_status 
    ON public.subscriptions(status);
CREATE INDEX IF NOT EXISTS idx_subscriptions_plan_type 
    ON public.subscriptions(plan_type);

-- Habilitar RLS
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;

-- Políticas RLS
CREATE POLICY "users_select_own_subscription"
    ON public.subscriptions
    FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "service_role_all_subscriptions"
    ON public.subscriptions
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- Trigger para updated_at
CREATE TRIGGER set_subscriptions_updated_at
    BEFORE UPDATE ON public.subscriptions
    FOR EACH ROW
    EXECUTE FUNCTION public.set_updated_at();


-- ============================================
-- 4. PERMISOS
-- ============================================

-- template_versions
GRANT ALL ON public.template_versions TO postgres, service_role;
GRANT ALL ON public.template_versions TO authenticated;

-- published_sites
GRANT ALL ON public.published_sites TO postgres, service_role;
GRANT ALL ON public.published_sites TO authenticated;

-- subscriptions
GRANT ALL ON public.subscriptions TO postgres, service_role;
GRANT SELECT ON public.subscriptions TO authenticated;


-- ============================================
-- 5. VERIFICACIÓN
-- ============================================

-- Ver todas las tablas creadas
SELECT 
    tablename,
    tableowner
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;

-- ============================================
-- ✅ LISTO!
-- ============================================
-- Nuevas tablas creadas:
-- 1. template_versions - Para guardar ediciones de plantillas
-- 2. published_sites - Para sitios web publicados
-- 3. subscriptions - Para suscripciones/planes de usuarios
-- ============================================
