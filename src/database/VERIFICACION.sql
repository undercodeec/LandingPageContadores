-- ============================================
-- COMANDOS DE VERIFICACIÓN RÁPIDA
-- Copia y pega estos comandos para diagnosticar
-- ============================================

-- ============================================
-- 1. VERIFICAR USUARIOS
-- ============================================
SELECT 
    email,
    email_confirmed_at,
    created_at,
    CASE 
        WHEN email_confirmed_at IS NOT NULL THEN '✅ Confirmado'
        ELSE '❌ SIN CONFIRMAR - ESTO CAUSA ERRORES'
    END as estado
FROM auth.users 
ORDER BY created_at DESC;

-- ============================================
-- 2. VERIFICAR TABLAS
-- ============================================
SELECT 
    tablename,
    CASE 
        WHEN tablename IN ('profiles', 'landing_pages', 'payments') THEN '✅ Existe'
        ELSE '❓ Otra tabla'
    END as estado
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;

-- ============================================
-- 3. VERIFICAR POLÍTICAS RLS
-- ============================================
SELECT 
    tablename,
    policyname,
    cmd as comando,
    roles,
    CASE 
        WHEN policyname LIKE '%authenticated%' THEN '✅ Correcto'
        WHEN policyname LIKE '%service_role%' THEN '✅ Correcto'
        ELSE '⚠️ Revisar'
    END as estado
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- ============================================
-- 4. VERIFICAR TRIGGERS
-- ============================================
SELECT 
    t.tgname AS trigger_name,
    c.relname AS tabla,
    p.proname AS funcion,
    CASE 
        WHEN t.tgenabled = 'O' THEN '✅ Activo'
        WHEN t.tgenabled = 'D' THEN '❌ DESACTIVADO'
        ELSE '❓ Desconocido'
    END as estado
FROM pg_trigger t
JOIN pg_class c ON t.tgrelid = c.oid
JOIN pg_proc p ON t.tgfoid = p.oid
WHERE c.relname IN ('users', 'profiles', 'landing_pages', 'payments')
ORDER BY c.relname, t.tgname;

-- ============================================
-- 5. VERIFICAR PERFILES
-- ============================================
SELECT 
    p.email,
    p.full_name,
    p.business_name,
    p.created_at,
    CASE 
        WHEN p.id IS NOT NULL THEN '✅ Perfil existe'
        ELSE '❌ Sin perfil'
    END as estado
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.id
ORDER BY u.created_at DESC;

-- ============================================
-- 6. VERIFICAR ESTRUCTURA DE PROFILES
-- ============================================
SELECT 
    column_name,
    data_type,
    is_nullable,
    CASE 
        WHEN column_name = 'business_name' AND is_nullable = 'YES' THEN '✅ OPCIONAL (correcto)'
        WHEN column_name = 'business_name' AND is_nullable = 'NO' THEN '❌ OBLIGATORIO (incorrecto)'
        ELSE '✅'
    END as estado
FROM information_schema.columns
WHERE table_name = 'profiles' 
  AND table_schema = 'public'
ORDER BY ordinal_position;

-- ============================================
-- 7. CONTAR REGISTROS
-- ============================================
SELECT 
    (SELECT COUNT(*) FROM auth.users) as total_usuarios,
    (SELECT COUNT(*) FROM auth.users WHERE email_confirmed_at IS NOT NULL) as usuarios_confirmados,
    (SELECT COUNT(*) FROM auth.users WHERE email_confirmed_at IS NULL) as usuarios_sin_confirmar,
    (SELECT COUNT(*) FROM public.profiles) as total_perfiles,
    (SELECT COUNT(*) FROM public.landing_pages) as total_landing_pages,
    (SELECT COUNT(*) FROM public.payments) as total_pagos;

-- ============================================
-- 8. VERIFICAR PERMISOS
-- ============================================
SELECT 
    schemaname,
    tablename,
    CASE 
        WHEN has_table_privilege('authenticated', tablename, 'SELECT') THEN '✅'
        ELSE '❌'
    END as select_auth,
    CASE 
        WHEN has_table_privilege('authenticated', tablename, 'INSERT') THEN '✅'
        ELSE '❌'
    END as insert_auth,
    CASE 
        WHEN has_table_privilege('authenticated', tablename, 'UPDATE') THEN '✅'
        ELSE '❌'
    END as update_auth
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;

-- ============================================
-- 9. VERIFICAR RLS ESTÁ ACTIVADO
-- ============================================
SELECT 
    schemaname,
    tablename,
    CASE 
        WHEN rowsecurity THEN '✅ RLS ACTIVADO'
        ELSE '❌ RLS DESACTIVADO (PELIGRO)'
    END as estado_rls
FROM pg_tables t
JOIN pg_class c ON t.tablename = c.relname
WHERE schemaname = 'public'
ORDER BY tablename;

-- ============================================
-- 10. RESUMEN GENERAL
-- ============================================
WITH stats AS (
    SELECT 
        (SELECT COUNT(*) FROM auth.users WHERE email_confirmed_at IS NOT NULL) as usuarios_ok,
        (SELECT COUNT(*) FROM auth.users WHERE email_confirmed_at IS NULL) as usuarios_problema,
        (SELECT COUNT(*) FROM pg_policies WHERE schemaname = 'public') as politicas_count,
        (SELECT COUNT(*) FROM pg_trigger t 
         JOIN pg_class c ON t.tgrelid = c.oid 
         WHERE c.relname = 'users' AND t.tgname = 'on_auth_user_created') as trigger_ok,
        (SELECT COUNT(*) FROM pg_tables WHERE schemaname = 'public' AND tablename IN ('profiles', 'landing_pages', 'payments')) as tablas_ok
)
SELECT 
    '🎯 DIAGNÓSTICO GENERAL' as titulo,
    CASE 
        WHEN usuarios_problema = 0 
         AND politicas_count >= 5 
         AND trigger_ok = 1 
         AND tablas_ok = 3 
        THEN '✅ TODO CORRECTO - Sistema listo para usar'
        WHEN usuarios_problema > 0 
        THEN '❌ HAY USUARIOS SIN CONFIRMAR - Ejecuta quick-fix'
        WHEN tablas_ok < 3 
        THEN '❌ FALTAN TABLAS - Ejecuta reset-database.sql'
        WHEN politicas_count < 5 
        THEN '⚠️ POCAS POLÍTICAS - Verifica configuración RLS'
        WHEN trigger_ok = 0 
        THEN '❌ FALTA TRIGGER - Ejecuta reset-database.sql'
        ELSE '⚠️ REVISAR CONFIGURACIÓN'
    END as diagnostico,
    usuarios_ok || ' usuarios confirmados' as info_usuarios,
    politicas_count || ' políticas RLS' as info_politicas,
    tablas_ok || '/3 tablas creadas' as info_tablas,
    CASE WHEN trigger_ok = 1 THEN '✅ Trigger activo' ELSE '❌ Sin trigger' END as info_trigger
FROM stats;

-- ============================================
-- ✅ INTERPRETACIÓN DE RESULTADOS
-- ============================================
/*

📊 Consulta 1: VERIFICAR USUARIOS
   - Todos deben tener "✅ Confirmado"
   - Si hay "❌", ejecuta quick-fix-email-confirmation.sql

📋 Consulta 2: VERIFICAR TABLAS
   - Deben existir: profiles, landing_pages, payments
   - Si faltan, ejecuta reset-database.sql

🔐 Consulta 3: VERIFICAR POLÍTICAS RLS
   - Debe haber al menos 5 políticas
   - Todas deben tener "✅ Correcto"

🔧 Consulta 4: VERIFICAR TRIGGERS
   - on_auth_user_created debe estar "✅ Activo"
   - Si está "❌ DESACTIVADO", ejecuta:
     ALTER TABLE auth.users ENABLE TRIGGER on_auth_user_created;

👤 Consulta 5: VERIFICAR PERFILES
   - Cada usuario debe tener "✅ Perfil existe"
   - Si hay "❌", el trigger no funciona

📝 Consulta 6: VERIFICAR ESTRUCTURA DE PROFILES
   - business_name debe ser "✅ OPCIONAL"
   - Si es obligatorio, ejecuta reset-database.sql

🔢 Consulta 7: CONTAR REGISTROS
   - usuarios_confirmados debe = total_usuarios
   - total_perfiles debe = total_usuarios

🔑 Consulta 8: VERIFICAR PERMISOS
   - authenticated debe tener ✅ en SELECT, INSERT, UPDATE

🛡️ Consulta 9: VERIFICAR RLS ESTÁ ACTIVADO
   - Todas las tablas deben mostrar "✅ RLS ACTIVADO"

🎯 Consulta 10: RESUMEN GENERAL
   - Si dice "✅ TODO CORRECTO": ¡Estás listo!
   - Si dice otra cosa: Sigue las recomendaciones

*/

-- ============================================
-- 📝 QUICK FIXES RÁPIDOS
-- ============================================

-- Fix 1: Confirmar usuarios
-- UPDATE auth.users SET email_confirmed_at = NOW() WHERE email_confirmed_at IS NULL;

-- Fix 2: Reactivar trigger
-- ALTER TABLE auth.users ENABLE TRIGGER on_auth_user_created;

-- Fix 3: Habilitar RLS en una tabla
-- ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
