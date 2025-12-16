-- ============================================
-- QUICK FIX: Desactivar verificación de email
-- Ejecuta esto si NO quieres borrar toda la BD
-- ============================================

-- 1. Confirmar TODOS los usuarios existentes
UPDATE auth.users 
SET email_confirmed_at = COALESCE(email_confirmed_at, NOW()),
    confirmation_token = NULL,
    confirmation_sent_at = NULL
WHERE email_confirmed_at IS NULL;

-- 2. Verificar que funcionó
SELECT 
    email,
    email_confirmed_at,
    CASE 
        WHEN email_confirmed_at IS NOT NULL THEN '✅ Confirmado'
        ELSE '❌ Pendiente'
    END as estado
FROM auth.users 
ORDER BY created_at DESC;

-- 3. Verificar políticas RLS (deben existir)
SELECT 
    schemaname,
    tablename,
    policyname,
    cmd
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- ============================================
-- ✅ Si ves todos los usuarios con estado "✅ Confirmado"
-- y las políticas listadas, entonces:
-- 1. Borra localStorage del navegador
-- 2. Recarga la página
-- 3. Intenta hacer login
-- ============================================
