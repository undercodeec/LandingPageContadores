-- ============================================
-- SCHEMA COMPLETO PARA LANDINGPAGE.EC
-- Incluye soporte para builds de HTML estático
-- Ejecutar en Supabase SQL Editor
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

CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);

-- ============================================
-- TABLA: templates
-- Plantillas disponibles para crear sitios
-- ============================================
CREATE TABLE IF NOT EXISTS public.templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE,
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

CREATE INDEX IF NOT EXISTS idx_templates_category ON public.templates(category);
CREATE INDEX IF NOT EXISTS idx_templates_price_tier ON public.templates(price_tier);
CREATE INDEX IF NOT EXISTS idx_templates_is_active ON public.templates(is_active);

-- ============================================
-- TABLA: sites
-- Sitios web creados por los usuarios
-- INCLUYE: soporte para builds de HTML estático
-- ============================================
CREATE TABLE IF NOT EXISTS public.sites (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    template_id UUID REFERENCES public.templates(id),
    domain TEXT UNIQUE,
    custom_domain TEXT UNIQUE,
    -- Status con estados para builds
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'build_ready', 'deploying', 'published', 'archived')),
    -- SEO
    seo_title TEXT,
    seo_description TEXT,
    -- Contenido del editor (JSONB con TemplateChanges)
    content JSONB DEFAULT '{}'::jsonb,
    settings JSONB DEFAULT '{}'::jsonb,
    -- Campos para BUILDS
    build_url TEXT,
    build_generated_at TIMESTAMPTZ,
    payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
    -- Timestamps
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    published_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_sites_user_id ON public.sites(user_id);
CREATE INDEX IF NOT EXISTS idx_sites_template_id ON public.sites(template_id);
CREATE INDEX IF NOT EXISTS idx_sites_status ON public.sites(status);
CREATE INDEX IF NOT EXISTS idx_sites_domain ON public.sites(domain);
CREATE INDEX IF NOT EXISTS idx_sites_custom_domain ON public.sites(custom_domain);
CREATE INDEX IF NOT EXISTS idx_sites_payment_status ON public.sites(payment_status);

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

CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id ON public.subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_status ON public.subscriptions(status);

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

CREATE INDEX IF NOT EXISTS idx_analytics_site_id ON public.analytics(site_id);
CREATE INDEX IF NOT EXISTS idx_analytics_date ON public.analytics(date);

-- ============================================
-- TABLA: template_versions
-- Versiones guardadas de plantillas editadas
-- ============================================
CREATE TABLE IF NOT EXISTS public.template_versions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    landing_page_id TEXT,
    version_name TEXT DEFAULT 'Versión sin nombre',
    changes JSONB NOT NULL DEFAULT '{}'::jsonb,
    is_published BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_template_versions_user_id ON public.template_versions(user_id);

-- ============================================
-- TABLA: published_sites
-- Sitios publicados con toda su configuración
-- ============================================
CREATE TABLE IF NOT EXISTS public.published_sites (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    template_version_id UUID REFERENCES public.template_versions(id),
    domain TEXT UNIQUE NOT NULL,
    custom_domain TEXT UNIQUE,
    business_name TEXT NOT NULL,
    emails JSONB DEFAULT '[]'::jsonb,
    dns_configured BOOLEAN DEFAULT false,
    ssl_enabled BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    published_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_published_sites_user_id ON public.published_sites(user_id);
CREATE INDEX IF NOT EXISTS idx_published_sites_domain ON public.published_sites(domain);

-- ============================================
-- TABLA: payments
-- Registro de pagos realizados
-- ============================================
CREATE TABLE IF NOT EXISTS public.payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    site_id UUID REFERENCES public.sites(id),
    amount DECIMAL(10, 2) NOT NULL,
    currency TEXT DEFAULT 'USD',
    payment_method TEXT NOT NULL CHECK (payment_method IN ('stripe', 'payphone', 'pagoplux', 'transfer')),
    payment_id TEXT,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_payments_user_id ON public.payments(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON public.payments(status);

-- ============================================
-- TRIGGERS
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_templates_updated_at ON public.templates;
CREATE TRIGGER update_templates_updated_at
    BEFORE UPDATE ON public.templates
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_sites_updated_at ON public.sites;
CREATE TRIGGER update_sites_updated_at
    BEFORE UPDATE ON public.sites
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_subscriptions_updated_at ON public.subscriptions;
CREATE TRIGGER update_subscriptions_updated_at
    BEFORE UPDATE ON public.subscriptions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Trigger para crear perfil automáticamente al registrar usuario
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

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.template_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.published_sites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

-- Políticas para profiles
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
CREATE POLICY "Users can view their own profile"
    ON public.profiles FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile"
    ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Políticas para sites
DROP POLICY IF EXISTS "Users can view their own sites" ON public.sites;
CREATE POLICY "Users can view their own sites"
    ON public.sites FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own sites" ON public.sites;
CREATE POLICY "Users can insert their own sites"
    ON public.sites FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own sites" ON public.sites;
CREATE POLICY "Users can update their own sites"
    ON public.sites FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own sites" ON public.sites;
CREATE POLICY "Users can delete their own sites"
    ON public.sites FOR DELETE USING (auth.uid() = user_id);

-- Políticas para templates (todos pueden ver)
DROP POLICY IF EXISTS "Anyone can view active templates" ON public.templates;
CREATE POLICY "Anyone can view active templates"
    ON public.templates FOR SELECT USING (is_active = true);

-- Políticas para subscriptions
DROP POLICY IF EXISTS "Users can view their own subscriptions" ON public.subscriptions;
CREATE POLICY "Users can view their own subscriptions"
    ON public.subscriptions FOR SELECT USING (auth.uid() = user_id);

-- Políticas para template_versions
DROP POLICY IF EXISTS "Users can manage their own versions" ON public.template_versions;
CREATE POLICY "Users can manage their own versions"
    ON public.template_versions FOR ALL USING (auth.uid() = user_id);

-- Políticas para published_sites
DROP POLICY IF EXISTS "Users can manage their published sites" ON public.published_sites;
CREATE POLICY "Users can manage their published sites"
    ON public.published_sites FOR ALL USING (auth.uid() = user_id);

-- Políticas para payments
DROP POLICY IF EXISTS "Users can view their own payments" ON public.payments;
CREATE POLICY "Users can view their own payments"
    ON public.payments FOR SELECT USING (auth.uid() = user_id);

-- ============================================
-- DATOS INICIALES - PLANTILLAS
-- ============================================

INSERT INTO public.templates (id, name, slug, description, category, price_tier, features, is_active) VALUES
    (
        uuid_generate_v4(),
        'Modern Minimalist',
        'modern-minimalist',
        'Diseño moderno y minimalista, ideal para contadores que buscan una imagen limpia y profesional',
        'modern',
        'basic',
        '["Diseño responsive", "Formulario de contacto", "Sección de servicios", "WhatsApp integrado", "SEO básico"]'::jsonb,
        true
    ),
    (
        uuid_generate_v4(),
        'Corporate Elite',
        'corporate-elite',
        'Plantilla corporativa de alto nivel para firmas de contabilidad establecidas',
        'corporate',
        'premium',
        '["Diseño corporativo", "Múltiples secciones", "Estadísticas animadas", "Blog integrado", "SEO avanzado"]'::jsonb,
        true
    ),
    (
        uuid_generate_v4(),
        'Executive Pro',
        'executive-pro',
        'Para profesionales ejecutivos que buscan destacar su experiencia y credibilidad',
        'executive',
        'premium',
        '["Diseño ejecutivo", "Testimonios", "Casos de éxito", "Llamada a acción destacada", "Integración redes sociales"]'::jsonb,
        true
    ),
    (
        uuid_generate_v4(),
        'Professional Classic',
        'professional-classic',
        'Estilo clásico y profesional, perfecto para contadores con años de experiencia',
        'classic',
        'basic',
        '["Diseño clásico", "Información de contacto destacada", "Servicios detallados", "Mapa integrado"]'::jsonb,
        true
    ),
    (
        uuid_generate_v4(),
        'Trust Builder',
        'trust-builder',
        'Enfocada en generar confianza con testimonios y garantías destacadas',
        'trust',
        'premium',
        '["Testimonios destacados", "Indicadores de confianza", "Garantías visibles", "WhatsApp flotante", "Diseño persuasivo"]'::jsonb,
        true
    )
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- STORAGE: Bucket para builds
-- ============================================

-- Nota: Este comando debe ejecutarse desde el Dashboard de Supabase
-- en Storage > Create new bucket, o usando la API
-- INSERT INTO storage.buckets (id, name, public) VALUES ('site-builds', 'site-builds', true);

-- ============================================
-- MENSAJE DE CONFIRMACIÓN
-- ============================================

SELECT 'Schema creado exitosamente con soporte para builds' as mensaje;
