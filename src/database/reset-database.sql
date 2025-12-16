-- ============================================
-- SCRIPT DE REINICIO COMPLETO DE BASE DE DATOS
-- LandingPage.ec - Sin verificación de email
-- ============================================

-- ============================================
-- 1. LIMPIAR TODO (CUIDADO: ESTO BORRA TODOS LOS DATOS)
-- ============================================

-- Eliminar triggers
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP TRIGGER IF EXISTS set_profiles_updated_at ON public.profiles;
DROP TRIGGER IF EXISTS set_landing_pages_updated_at ON public.landing_pages;

-- Eliminar funciones
DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;
DROP FUNCTION IF EXISTS public.set_updated_at() CASCADE;

-- Eliminar tablas en orden (debido a dependencias)
DROP TABLE IF EXISTS public.payments CASCADE;
DROP TABLE IF EXISTS public.landing_pages CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

-- Confirmar TODOS los usuarios existentes en auth
UPDATE auth.users 
SET email_confirmed_at = NOW(),
    confirmation_token = NULL,
    confirmation_sent_at = NULL
WHERE email_confirmed_at IS NULL;

-- ============================================
-- 2. FUNCIÓN PARA ACTUALIZAR updated_at
-- ============================================

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- 3. TABLA: profiles
-- Perfiles de usuario vinculados con auth.users
-- ============================================

CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    business_name TEXT, -- OPCIONAL
    avatar_url TEXT,
    phone TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Habilitar RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Políticas RLS para profiles
CREATE POLICY "authenticated_select_own_profile"
    ON public.profiles
    FOR SELECT
    TO authenticated
    USING (auth.uid() = id);

CREATE POLICY "authenticated_update_own_profile"
    ON public.profiles
    FOR UPDATE
    TO authenticated
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

CREATE POLICY "authenticated_insert_own_profile"
    ON public.profiles
    FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = id);

CREATE POLICY "service_role_all_profiles"
    ON public.profiles
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- Trigger para actualizar updated_at
CREATE TRIGGER set_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.set_updated_at();

-- ============================================
-- 4. TABLA: landing_pages
-- Landing pages creadas por los usuarios
-- ============================================

CREATE TABLE public.landing_pages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    content JSONB DEFAULT '{}'::jsonb,
    template TEXT DEFAULT 'basic',
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    custom_domain TEXT,
    favicon_url TEXT,
    og_image_url TEXT,
    analytics_enabled BOOLEAN DEFAULT true,
    seo_title TEXT,
    seo_description TEXT,
    seo_keywords TEXT[],
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    published_at TIMESTAMPTZ
);

-- Índices para performance
CREATE INDEX idx_landing_pages_user_id ON public.landing_pages(user_id);
CREATE INDEX idx_landing_pages_slug ON public.landing_pages(slug);
CREATE INDEX idx_landing_pages_status ON public.landing_pages(status);

-- Habilitar RLS
ALTER TABLE public.landing_pages ENABLE ROW LEVEL SECURITY;

-- Políticas RLS para landing_pages
CREATE POLICY "users_select_own_pages"
    ON public.landing_pages
    FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "users_insert_own_pages"
    ON public.landing_pages
    FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "users_update_own_pages"
    ON public.landing_pages
    FOR UPDATE
    TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "users_delete_own_pages"
    ON public.landing_pages
    FOR DELETE
    TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "service_role_all_pages"
    ON public.landing_pages
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- Trigger para actualizar updated_at
CREATE TRIGGER set_landing_pages_updated_at
    BEFORE UPDATE ON public.landing_pages
    FOR EACH ROW
    EXECUTE FUNCTION public.set_updated_at();

-- ============================================
-- 5. TABLA: payments
-- Historial de pagos de los usuarios
-- ============================================

CREATE TABLE public.payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    landing_page_id UUID REFERENCES public.landing_pages(id) ON DELETE SET NULL,
    amount DECIMAL(10, 2) NOT NULL,
    currency TEXT DEFAULT 'USD' NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
    payment_method TEXT CHECK (payment_method IN ('stripe', 'payphone', 'manual')),
    payment_intent_id TEXT,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Índices para performance
CREATE INDEX idx_payments_user_id ON public.payments(user_id);
CREATE INDEX idx_payments_landing_page_id ON public.payments(landing_page_id);
CREATE INDEX idx_payments_status ON public.payments(status);

-- Habilitar RLS
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

-- Políticas RLS para payments
CREATE POLICY "users_select_own_payments"
    ON public.payments
    FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "service_role_all_payments"
    ON public.payments
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- ============================================
-- 6. FUNCIÓN Y TRIGGER: Crear perfil automáticamente
-- ============================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
    -- Crear perfil automáticamente cuando se registra un usuario
    INSERT INTO public.profiles (id, email, full_name, business_name, avatar_url)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', 'Usuario'),
        COALESCE(NEW.raw_user_meta_data->>'business_name', ''),
        'https://ui-avatars.com/api/?name=' || COALESCE(NEW.raw_user_meta_data->>'full_name', 'User') || '&background=218089&color=fff'
    )
    ON CONFLICT (id) DO NOTHING;
    
    RETURN NEW;
EXCEPTION
    WHEN OTHERS THEN
        RAISE WARNING 'Error en handle_new_user: %', SQLERRM;
        RETURN NEW;
END;
$$;

-- Trigger para crear perfil
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- 7. PERMISOS
-- ============================================

GRANT USAGE ON SCHEMA public TO postgres, anon, authenticated, service_role;

GRANT ALL ON public.profiles TO postgres, service_role;
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;

GRANT ALL ON public.landing_pages TO postgres, service_role;
GRANT ALL ON public.landing_pages TO authenticated;

GRANT ALL ON public.payments TO postgres, service_role;
GRANT SELECT ON public.payments TO authenticated;

-- ============================================
-- 8. DATOS DE PRUEBA (OPCIONAL)
-- ============================================

-- Puedes descomentar esto para crear datos de prueba
-- INSERT INTO public.profiles (id, email, full_name, business_name, avatar_url)
-- VALUES (
--     '00000000-0000-0000-0000-000000000001',
--     'test@example.com',
--     'Usuario de Prueba',
--     'Mi Negocio',
--     'https://ui-avatars.com/api/?name=Usuario+de+Prueba&background=218089&color=fff'
-- );

-- ============================================
-- 9. VERIFICACIÓN
-- ============================================

-- Ver todas las tablas creadas
SELECT 
    schemaname,
    tablename,
    tableowner
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;

-- Ver todas las políticas RLS
SELECT 
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- Ver todos los triggers
SELECT 
    trigger_name,
    event_manipulation,
    event_object_table,
    action_statement
FROM information_schema.triggers
WHERE trigger_schema = 'public'
ORDER BY event_object_table, trigger_name;

-- Ver usuarios confirmados
SELECT 
    email,
    email_confirmed_at,
    CASE 
        WHEN email_confirmed_at IS NOT NULL THEN '✅ Confirmado'
        ELSE '❌ Pendiente'
    END as estado
FROM auth.users 
ORDER BY created_at DESC;

-- ============================================
-- ✅ LISTO!
-- ============================================
-- Ahora puedes:
-- 1. Registrar usuarios sin confirmación de email
-- 2. Hacer login inmediatamente
-- 3. Los perfiles se crean automáticamente
-- ============================================
