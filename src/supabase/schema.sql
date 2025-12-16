-- ============================================
-- SCHEMA PARA LANDINGPAGE.EC
-- Base de datos para plataforma de landing pages para contadores
-- ============================================

-- Habilitar extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================
-- TABLA: profiles
-- Perfiles de usuario vinculados con auth.users
-- ============================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    business_name TEXT NOT NULL,
    avatar_url TEXT,
    phone TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices para profiles
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);

-- ============================================
-- TABLA: templates
-- Plantillas disponibles para crear sitios
-- ============================================
CREATE TABLE IF NOT EXISTS public.templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    price_tier TEXT NOT NULL CHECK (price_tier IN ('basic', 'premium', 'custom')),
    preview_url TEXT,
    thumbnail_url TEXT,
    features JSONB DEFAULT '[]'::jsonb,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices para templates
CREATE INDEX IF NOT EXISTS idx_templates_category ON public.templates(category);
CREATE INDEX IF NOT EXISTS idx_templates_price_tier ON public.templates(price_tier);
CREATE INDEX IF NOT EXISTS idx_templates_is_active ON public.templates(is_active);

-- ============================================
-- TABLA: sites
-- Sitios web creados por los usuarios
-- ============================================
CREATE TABLE IF NOT EXISTS public.sites (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    template_id UUID NOT NULL REFERENCES public.templates(id),
    domain TEXT UNIQUE,
    custom_domain TEXT UNIQUE,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    seo_title TEXT,
    seo_description TEXT,
    content JSONB DEFAULT '{}'::jsonb,
    settings JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    published_at TIMESTAMPTZ
);

-- Índices para sites
CREATE INDEX IF NOT EXISTS idx_sites_user_id ON public.sites(user_id);
CREATE INDEX IF NOT EXISTS idx_sites_template_id ON public.sites(template_id);
CREATE INDEX IF NOT EXISTS idx_sites_status ON public.sites(status);
CREATE INDEX IF NOT EXISTS idx_sites_domain ON public.sites(domain);
CREATE INDEX IF NOT EXISTS idx_sites_custom_domain ON public.sites(custom_domain);

-- ============================================
-- TABLA: subscriptions
-- Suscripciones y pagos de los usuarios
-- ============================================
CREATE TABLE IF NOT EXISTS public.subscriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    plan TEXT NOT NULL CHECK (plan IN ('basic', 'premium', 'custom')),
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'cancelled', 'expired')),
    stripe_subscription_id TEXT UNIQUE,
    stripe_customer_id TEXT,
    current_period_start TIMESTAMPTZ NOT NULL,
    current_period_end TIMESTAMPTZ NOT NULL,
    cancel_at_period_end BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices para subscriptions
CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id ON public.subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_status ON public.subscriptions(status);
CREATE INDEX IF NOT EXISTS idx_subscriptions_stripe_subscription_id ON public.subscriptions(stripe_subscription_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_stripe_customer_id ON public.subscriptions(stripe_customer_id);

-- ============================================
-- TABLA: analytics
-- Datos de analítica para cada sitio
-- ============================================
CREATE TABLE IF NOT EXISTS public.analytics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    site_id UUID NOT NULL REFERENCES public.sites(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    page_views INTEGER DEFAULT 0,
    unique_visitors INTEGER DEFAULT 0,
    bounce_rate DECIMAL(5, 2) DEFAULT 0.0,
    avg_session_duration INTEGER DEFAULT 0,
    conversions INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(site_id, date)
);

-- Índices para analytics
CREATE INDEX IF NOT EXISTS idx_analytics_site_id ON public.analytics(site_id);
CREATE INDEX IF NOT EXISTS idx_analytics_date ON public.analytics(date);
CREATE INDEX IF NOT EXISTS idx_analytics_site_date ON public.analytics(site_id, date);

-- ============================================
-- TRIGGERS
-- ============================================

-- Trigger para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Aplicar trigger a las tablas correspondientes
DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_templates_updated_at ON public.templates;
CREATE TRIGGER update_templates_updated_at
    BEFORE UPDATE ON public.templates
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_sites_updated_at ON public.sites;
CREATE TRIGGER update_sites_updated_at
    BEFORE UPDATE ON public.sites
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_subscriptions_updated_at ON public.subscriptions;
CREATE TRIGGER update_subscriptions_updated_at
    BEFORE UPDATE ON public.subscriptions
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Trigger para crear perfil automáticamente cuando se registra un usuario
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, business_name, avatar_url)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
        COALESCE(NEW.raw_user_meta_data->>'business_name', ''),
        'https://ui-avatars.com/api/?name=' || COALESCE(NEW.raw_user_meta_data->>'full_name', 'User') || '&background=218089&color=fff'
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Aplicar trigger para nuevos usuarios
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Habilitar RLS en todas las tablas
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics ENABLE ROW LEVEL SECURITY;

-- Políticas para profiles
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
CREATE POLICY "Users can view their own profile"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id);

-- Políticas para sites
DROP POLICY IF EXISTS "Users can view their own sites" ON public.sites;
CREATE POLICY "Users can view their own sites"
    ON public.sites FOR SELECT
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own sites" ON public.sites;
CREATE POLICY "Users can insert their own sites"
    ON public.sites FOR INSERT
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own sites" ON public.sites;
CREATE POLICY "Users can update their own sites"
    ON public.sites FOR UPDATE
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own sites" ON public.sites;
CREATE POLICY "Users can delete their own sites"
    ON public.sites FOR DELETE
    USING (auth.uid() = user_id);

-- Políticas para templates (todos pueden ver templates activos)
DROP POLICY IF EXISTS "Anyone can view active templates" ON public.templates;
CREATE POLICY "Anyone can view active templates"
    ON public.templates FOR SELECT
    USING (is_active = true);

-- Políticas para subscriptions
DROP POLICY IF EXISTS "Users can view their own subscriptions" ON public.subscriptions;
CREATE POLICY "Users can view their own subscriptions"
    ON public.subscriptions FOR SELECT
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own subscriptions" ON public.subscriptions;
CREATE POLICY "Users can insert their own subscriptions"
    ON public.subscriptions FOR INSERT
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own subscriptions" ON public.subscriptions;
CREATE POLICY "Users can update their own subscriptions"
    ON public.subscriptions FOR UPDATE
    USING (auth.uid() = user_id);

-- Políticas para analytics
DROP POLICY IF EXISTS "Users can view analytics of their sites" ON public.analytics;
CREATE POLICY "Users can view analytics of their sites"
    ON public.analytics FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.sites
            WHERE sites.id = analytics.site_id
            AND sites.user_id = auth.uid()
        )
    );

DROP POLICY IF EXISTS "Users can insert analytics for their sites" ON public.analytics;
CREATE POLICY "Users can insert analytics for their sites"
    ON public.analytics FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.sites
            WHERE sites.id = analytics.site_id
            AND sites.user_id = auth.uid()
        )
    );

-- ============================================
-- DATOS INICIALES - PLANTILLAS
-- ============================================

-- Insertar plantillas predefinidas
INSERT INTO public.templates (id, name, description, category, price_tier, features, is_active) VALUES
    (
        uuid_generate_v4(),
        'Plantilla Básica',
        'Plantilla automática perfecta para comenzar rápidamente con una presencia web profesional',
        'basic',
        'basic',
        '["Diseño responsive", "Formulario de contacto", "Sección de servicios", "SEO básico"]'::jsonb,
        true
    ),
    (
        uuid_generate_v4(),
        'Plantilla Premium',
        'Diseño personalizado con características avanzadas y optimización completa',
        'premium',
        'premium',
        '["Diseño 100% personalizado", "Animaciones avanzadas", "SEO optimizado", "Integración con redes sociales", "Blog integrado"]'::jsonb,
        true
    ),
    (
        uuid_generate_v4(),
        'Plantilla Auditoría',
        'Especializada para servicios de auditoría contable con secciones específicas',
        'audit',
        'premium',
        '["Diseño especializado en auditoría", "Sección de servicios de auditoría", "Casos de éxito", "Certificaciones", "Formulario de cotización"]'::jsonb,
        true
    ),
    (
        uuid_generate_v4(),
        'Plantilla Custom',
        'Solución completamente personalizada con desarrollo a medida según tus necesidades',
        'custom',
        'custom',
        '["Desarrollo 100% a medida", "Funcionalidades personalizadas", "Integraciones avanzadas", "Sistema de gestión", "Soporte prioritario"]'::jsonb,
        true
    )
ON CONFLICT DO NOTHING;

-- ============================================
-- FUNCIONES ÚTILES
-- ============================================

-- Función para obtener estadísticas del usuario
CREATE OR REPLACE FUNCTION get_user_stats(user_uuid UUID)
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'total_sites', COUNT(DISTINCT s.id),
        'published_sites', COUNT(DISTINCT s.id) FILTER (WHERE s.status = 'published'),
        'draft_sites', COUNT(DISTINCT s.id) FILTER (WHERE s.status = 'draft'),
        'has_active_subscription', EXISTS(
            SELECT 1 FROM subscriptions
            WHERE user_id = user_uuid AND status = 'active'
        )
    ) INTO result
    FROM sites s
    WHERE s.user_id = user_uuid;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Función para obtener dominio único
CREATE OR REPLACE FUNCTION generate_unique_domain(site_name TEXT)
RETURNS TEXT AS $$
DECLARE
    base_domain TEXT;
    final_domain TEXT;
    counter INTEGER := 1;
BEGIN
    -- Limpiar y convertir el nombre a un formato válido de dominio
    base_domain := lower(regexp_replace(site_name, '[^a-zA-Z0-9]', '-', 'g'));
    base_domain := regexp_replace(base_domain, '-+', '-', 'g');
    base_domain := trim(both '-' from base_domain);
    
    final_domain := base_domain || '.landingpage.ec';
    
    -- Verificar si existe y generar uno único
    WHILE EXISTS(SELECT 1 FROM sites WHERE domain = final_domain) LOOP
        final_domain := base_domain || '-' || counter || '.landingpage.ec';
        counter := counter + 1;
    END LOOP;
    
    RETURN final_domain;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- COMENTARIOS EN TABLAS Y COLUMNAS
-- ============================================

COMMENT ON TABLE public.profiles IS 'Perfiles de usuario vinculados con auth.users';
COMMENT ON TABLE public.templates IS 'Plantillas disponibles para crear sitios web';
COMMENT ON TABLE public.sites IS 'Sitios web creados por los usuarios';
COMMENT ON TABLE public.subscriptions IS 'Suscripciones y pagos de los usuarios';
COMMENT ON TABLE public.analytics IS 'Datos de analítica para cada sitio web';

COMMENT ON COLUMN public.sites.content IS 'Contenido del sitio en formato JSON';
COMMENT ON COLUMN public.sites.settings IS 'Configuraciones del sitio en formato JSON';
COMMENT ON COLUMN public.templates.features IS 'Lista de características de la plantilla en formato JSON';
