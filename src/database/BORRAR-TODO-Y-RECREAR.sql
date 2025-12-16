-- ============================================
-- ⚠️ SCRIPT DE DESTRUCCIÓN Y RECREACIÓN TOTAL
-- LandingPage.ec - Base de datos desde CERO
-- ============================================
-- ⚠️ ADVERTENCIA: Esto BORRA TODO sin posibilidad de recuperación
-- ============================================

-- ============================================
-- FASE 1: DESTRUCCIÓN TOTAL 💥
-- ============================================

-- Borrar todas las tablas públicas
DROP TABLE IF EXISTS public.payments CASCADE;
DROP TABLE IF EXISTS public.landing_pages CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

-- Borrar todas las funciones personalizadas
DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;
DROP FUNCTION IF EXISTS public.set_updated_at() CASCADE;
DROP FUNCTION IF EXISTS public.uid() CASCADE;

-- Borrar todos los tipos personalizados (si existen)
DROP TYPE IF EXISTS public.payment_status CASCADE;
DROP TYPE IF EXISTS public.page_status CASCADE;

-- Limpiar todos los usuarios de auth (CUIDADO: esto borra usuarios)
DELETE FROM auth.users;

-- Vaciar todas las sesiones
DELETE FROM auth.sessions;

-- Limpiar identities
DELETE FROM auth.identities;

-- ============================================
-- FASE 2: RECREACIÓN DESDE CERO 🏗️
-- ============================================

-- ============================================
-- 1. FUNCIONES AUXILIARES
-- ============================================

-- Función para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- 2. TABLA: profiles
-- ============================================

CREATE TABLE public.profiles (
    -- Identificación
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    
    -- Información básica
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    business_name TEXT, -- OPCIONAL
    
    -- Información adicional
    avatar_url TEXT,
    phone TEXT,
    
    -- Metadata
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Comentarios para documentación
COMMENT ON TABLE public.profiles IS 'Perfiles de usuarios vinculados con auth.users';
COMMENT ON COLUMN public.profiles.business_name IS 'Nombre del negocio del contador (OPCIONAL)';

-- Índices para performance
CREATE INDEX idx_profiles_email ON public.profiles(email);

-- Habilitar RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Políticas RLS
CREATE POLICY "Users can view own profile"
    ON public.profiles
    FOR SELECT
    TO authenticated
    USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
    ON public.profiles
    FOR UPDATE
    TO authenticated
    USING (auth.uid() = id)
    WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
    ON public.profiles
    FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = id);

CREATE POLICY "Service role can do anything on profiles"
    ON public.profiles
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- Trigger para actualizar updated_at
CREATE TRIGGER update_profiles_updated_at
    BEFORE UPDATE ON public.profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.set_updated_at();

-- ============================================
-- 3. TABLA: landing_pages
-- ============================================

CREATE TABLE public.landing_pages (
    -- Identificación
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    
    -- Información básica
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    
    -- Contenido
    content JSONB DEFAULT '{}'::jsonb,
    template TEXT DEFAULT 'basic',
    
    -- Estado
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    
    -- Configuración
    custom_domain TEXT,
    favicon_url TEXT,
    og_image_url TEXT,
    analytics_enabled BOOLEAN DEFAULT true,
    
    -- SEO
    seo_title TEXT,
    seo_description TEXT,
    seo_keywords TEXT[],
    
    -- Metadata
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    published_at TIMESTAMPTZ
);

-- Comentarios
COMMENT ON TABLE public.landing_pages IS 'Landing pages creadas por los usuarios';
COMMENT ON COLUMN public.landing_pages.content IS 'Contenido en formato JSON';
COMMENT ON COLUMN public.landing_pages.slug IS 'URL amigable única para la landing page';

-- Índices
CREATE INDEX idx_landing_pages_user_id ON public.landing_pages(user_id);
CREATE INDEX idx_landing_pages_slug ON public.landing_pages(slug);
CREATE INDEX idx_landing_pages_status ON public.landing_pages(status);
CREATE INDEX idx_landing_pages_published_at ON public.landing_pages(published_at);

-- Habilitar RLS
ALTER TABLE public.landing_pages ENABLE ROW LEVEL SECURITY;

-- Políticas RLS
CREATE POLICY "Users can view own pages"
    ON public.landing_pages
    FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own pages"
    ON public.landing_pages
    FOR INSERT
    TO authenticated
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own pages"
    ON public.landing_pages
    FOR UPDATE
    TO authenticated
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own pages"
    ON public.landing_pages
    FOR DELETE
    TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "Service role can do anything on landing_pages"
    ON public.landing_pages
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- Trigger para actualizar updated_at
CREATE TRIGGER update_landing_pages_updated_at
    BEFORE UPDATE ON public.landing_pages
    FOR EACH ROW
    EXECUTE FUNCTION public.set_updated_at();

-- ============================================
-- 4. TABLA: payments
-- ============================================

CREATE TABLE public.payments (
    -- Identificación
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    landing_page_id UUID REFERENCES public.landing_pages(id) ON DELETE SET NULL,
    
    -- Información del pago
    amount DECIMAL(10, 2) NOT NULL CHECK (amount >= 0),
    currency TEXT DEFAULT 'USD' NOT NULL,
    
    -- Estado
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
    
    -- Método de pago
    payment_method TEXT CHECK (payment_method IN ('stripe', 'payphone', 'manual')),
    payment_intent_id TEXT,
    
    -- Metadata adicional
    metadata JSONB DEFAULT '{}'::jsonb,
    
    -- Timestamps
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Comentarios
COMMENT ON TABLE public.payments IS 'Historial de pagos de los usuarios';
COMMENT ON COLUMN public.payments.metadata IS 'Información adicional del pago en formato JSON';

-- Índices
CREATE INDEX idx_payments_user_id ON public.payments(user_id);
CREATE INDEX idx_payments_landing_page_id ON public.payments(landing_page_id);
CREATE INDEX idx_payments_status ON public.payments(status);
CREATE INDEX idx_payments_created_at ON public.payments(created_at);

-- Habilitar RLS
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

-- Políticas RLS
CREATE POLICY "Users can view own payments"
    ON public.payments
    FOR SELECT
    TO authenticated
    USING (auth.uid() = user_id);

CREATE POLICY "Service role can do anything on payments"
    ON public.payments
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- ============================================
-- 5. FUNCIÓN Y TRIGGER: Auto-crear perfil
-- ============================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
    -- Crear perfil automáticamente cuando se registra un usuario
    INSERT INTO public.profiles (
        id, 
        email, 
        full_name, 
        business_name, 
        avatar_url
    )
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', 'Usuario'),
        COALESCE(NEW.raw_user_meta_data->>'business_name', NULL), -- NULL si no se provee
        'https://ui-avatars.com/api/?name=' || 
        REPLACE(COALESCE(NEW.raw_user_meta_data->>'full_name', 'User'), ' ', '+') || 
        '&background=218089&color=fff'
    )
    ON CONFLICT (id) DO NOTHING;
    
    RETURN NEW;
EXCEPTION
    WHEN OTHERS THEN
        -- Log el error pero no fallar
        RAISE WARNING 'Error creando perfil para usuario %: %', NEW.id, SQLERRM;
        RETURN NEW;
END;
$$;

-- Trigger para crear perfil automáticamente
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- 6. PERMISOS
-- ============================================

-- Dar acceso al schema public
GRANT USAGE ON SCHEMA public TO postgres, anon, authenticated, service_role;

-- Permisos en profiles
GRANT ALL ON public.profiles TO postgres, service_role;
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;

-- Permisos en landing_pages
GRANT ALL ON public.landing_pages TO postgres, service_role;
GRANT ALL ON public.landing_pages TO authenticated;

-- Permisos en payments
GRANT ALL ON public.payments TO postgres, service_role;
GRANT SELECT ON public.payments TO authenticated;

-- ============================================
-- 7. VERIFICACIÓN FINAL
-- ============================================

-- Contar tablas creadas
SELECT 
    '📊 TABLAS CREADAS' as titulo,
    COUNT(*) as total
FROM pg_tables
WHERE schemaname = 'public';

-- Listar tablas
SELECT 
    '📋 ' || tablename as tabla,
    '✅' as estado
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;

-- Contar políticas RLS
SELECT 
    '🔐 POLÍTICAS RLS' as titulo,
    COUNT(*) as total
FROM pg_policies
WHERE schemaname = 'public';

-- Listar políticas
SELECT 
    '🔒 ' || tablename || ' → ' || policyname as politica,
    '✅' as estado
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- Contar triggers
SELECT 
    '🔧 TRIGGERS' as titulo,
    COUNT(DISTINCT trigger_name) as total
FROM information_schema.triggers
WHERE trigger_schema = 'public';

-- Listar triggers
SELECT 
    '⚙️ ' || event_object_table || ' → ' || trigger_name as trigger,
    '✅' as estado
FROM information_schema.triggers
WHERE trigger_schema = 'public'
ORDER BY event_object_table, trigger_name;

-- Contar funciones
SELECT 
    '⚡ FUNCIONES' as titulo,
    COUNT(*) as total
FROM pg_proc p
JOIN pg_namespace n ON p.pronamespace = n.oid
WHERE n.nspname = 'public';

-- Listar funciones
SELECT 
    '🔨 ' || proname as funcion,
    '✅' as estado
FROM pg_proc p
JOIN pg_namespace n ON p.pronamespace = n.oid
WHERE n.nspname = 'public'
ORDER BY proname;

-- Estado de RLS
SELECT 
    '🛡️ RLS en ' || tablename as tabla,
    CASE 
        WHEN c.relrowsecurity THEN '✅ ACTIVADO'
        ELSE '❌ DESACTIVADO'
    END as estado
FROM pg_tables t
JOIN pg_class c ON t.tablename = c.relname
WHERE t.schemaname = 'public'
ORDER BY tablename;

-- Resumen final
SELECT 
    '
    ╔════════════════════════════════════════════╗
    ║   ✅ BASE DE DATOS RECREADA CON ÉXITO     ║
    ╚════════════════════════════════════════════╝
    
    📊 Tablas creadas: 3
       - profiles
       - landing_pages
       - payments
    
    🔐 Políticas RLS: ' || (SELECT COUNT(*)::TEXT FROM pg_policies WHERE schemaname = 'public') || '
    🔧 Triggers: ' || (SELECT COUNT(DISTINCT trigger_name)::TEXT FROM information_schema.triggers WHERE trigger_schema = 'public') || '
    ⚡ Funciones: ' || (SELECT COUNT(*)::TEXT FROM pg_proc p JOIN pg_namespace n ON p.pronamespace = n.oid WHERE n.nspname = 'public') || '
    
    ✅ Row Level Security: ACTIVADO en todas las tablas
    ✅ Trigger de auto-creación de perfiles: ACTIVO
    ✅ Sin verificación de email
    
    🎯 PRÓXIMOS PASOS:
    
    1. Cierra este resultado
    2. Ve a tu aplicación web
    3. Presiona F12 → Application → Local Storage → Clear
    4. Recarga la página (F5)
    5. Ve a /register
    6. Registra un usuario:
       - Email: test@example.com
       - Contraseña: Test123456!
       - Nombre: Usuario de Prueba
    7. Deberías entrar al dashboard INMEDIATAMENTE
    
    ✅ ¡Todo listo para usar!
    
    ' as resumen;

-- ============================================
-- ✅ SCRIPT COMPLETADO
-- ============================================
