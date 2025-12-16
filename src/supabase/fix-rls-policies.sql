-- ============================================
-- FIX: Políticas RLS y Configuración de Auth
-- ============================================

-- 1. AGREGAR POLÍTICA DE INSERT PARA PROFILES
-- Esto permite que el trigger cree perfiles automáticamente
DROP POLICY IF EXISTS "Service role can insert profiles" ON public.profiles;
CREATE POLICY "Service role can insert profiles"
    ON public.profiles FOR INSERT
    WITH CHECK (true);

-- 2. ACTUALIZAR business_name PARA QUE SEA OPCIONAL
ALTER TABLE public.profiles 
ALTER COLUMN business_name DROP NOT NULL;

-- 3. ACTUALIZAR TRIGGER PARA MANEJAR business_name OPCIONAL
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, business_name, avatar_url)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', 'Usuario'),
        COALESCE(NEW.raw_user_meta_data->>'business_name', ''),
        'https://ui-avatars.com/api/?name=' || COALESCE(NEW.raw_user_meta_data->>'full_name', 'User') || '&background=218089&color=fff'
    )
    ON CONFLICT (id) DO UPDATE SET
        email = EXCLUDED.email,
        full_name = EXCLUDED.full_name,
        business_name = EXCLUDED.business_name,
        avatar_url = EXCLUDED.avatar_url,
        updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- INSTRUCCIONES ADICIONALES PARA SUPABASE DASHBOARD:
-- ============================================

-- IMPORTANTE: Ve al Dashboard de Supabase y ejecuta estos pasos:
-- 
-- 1. Desactivar confirmación de email (para desarrollo):
--    - Ve a: Authentication → Settings → Email Auth
--    - Desmarca "Enable email confirmations"
--    - Guarda los cambios
--
-- 2. O puedes ejecutar esto en SQL Editor:
--    UPDATE auth.users SET email_confirmed_at = NOW() 
--    WHERE email_confirmed_at IS NULL;
--
-- 3. Verificar políticas RLS:
--    - Ve a: Database → Tables → profiles
--    - Verifica que las políticas estén activas
