-- ============================================
-- QUERIES ÚTILES PARA LANDINGPAGE.EC
-- ============================================
-- Colección de queries útiles para administración,
-- verificación y debugging de la base de datos
-- ============================================

-- ============================================
-- VERIFICACIÓN GENERAL
-- ============================================

-- Ver todas las tablas y su número de registros
SELECT 
    schemaname,
    tablename,
    (xpath('/row/cnt/text()', 
        query_to_xml(format('SELECT COUNT(*) AS cnt FROM %I.%I', schemaname, tablename), false, true, ''))
    )[1]::text::int AS row_count
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;

-- Ver todas las extensiones instaladas
SELECT * FROM pg_extension;

-- Ver todas las políticas RLS
SELECT 
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd,
    qual
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- Ver todos los triggers
SELECT 
    event_object_table AS table_name,
    trigger_name,
    event_manipulation AS event,
    action_statement
FROM information_schema.triggers
WHERE event_object_schema = 'public'
ORDER BY event_object_table, trigger_name;

-- Ver todos los índices
SELECT
    schemaname,
    tablename,
    indexname,
    indexdef
FROM pg_indexes
WHERE schemaname = 'public'
ORDER BY tablename, indexname;

-- ============================================
-- USUARIOS Y PERFILES
-- ============================================

-- Ver todos los usuarios registrados
SELECT 
    u.id,
    u.email,
    u.created_at,
    u.email_confirmed_at,
    u.last_sign_in_at,
    u.raw_user_meta_data->>'full_name' AS full_name,
    u.raw_user_meta_data->>'business_name' AS business_name,
    p.phone
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.id
ORDER BY u.created_at DESC;

-- Contar usuarios por estado de confirmación
SELECT 
    COUNT(*) FILTER (WHERE email_confirmed_at IS NOT NULL) AS confirmed,
    COUNT(*) FILTER (WHERE email_confirmed_at IS NULL) AS unconfirmed,
    COUNT(*) AS total
FROM auth.users;

-- Usuarios registrados en las últimas 24 horas
SELECT 
    email,
    created_at,
    raw_user_meta_data->>'full_name' AS nombre
FROM auth.users
WHERE created_at > NOW() - INTERVAL '24 hours'
ORDER BY created_at DESC;

-- Buscar usuario por email
SELECT 
    u.*,
    p.*
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.id
WHERE u.email ILIKE '%@ejemplo.com'; -- Cambia el email

-- Ver perfiles sin usuario en auth (huérfanos)
SELECT p.*
FROM public.profiles p
LEFT JOIN auth.users u ON p.id = u.id
WHERE u.id IS NULL;

-- ============================================
-- PLANTILLAS
-- ============================================

-- Ver todas las plantillas
SELECT 
    id,
    name,
    category,
    price_tier,
    is_active,
    array_length(features, 1) as feature_count,
    created_at
FROM public.templates
ORDER BY price_tier, name;

-- Plantillas más usadas
SELECT 
    t.name,
    t.category,
    t.price_tier,
    COUNT(s.id) as sites_count
FROM public.templates t
LEFT JOIN public.sites s ON t.id = s.template_id
GROUP BY t.id, t.name, t.category, t.price_tier
ORDER BY sites_count DESC;

-- Plantillas sin usar
SELECT 
    t.name,
    t.category,
    t.price_tier,
    t.created_at
FROM public.templates t
LEFT JOIN public.sites s ON t.id = s.template_id
WHERE s.id IS NULL
ORDER BY t.created_at DESC;

-- ============================================
-- SITIOS WEB
-- ============================================

-- Ver todos los sitios con información del usuario
SELECT 
    s.id,
    s.name,
    s.domain,
    s.status,
    s.created_at,
    s.published_at,
    p.email as user_email,
    p.full_name as user_name,
    t.name as template_name
FROM public.sites s
JOIN public.profiles p ON s.user_id = p.id
JOIN public.templates t ON s.template_id = t.id
ORDER BY s.created_at DESC;

-- Sitios por estado
SELECT 
    status,
    COUNT(*) as count
FROM public.sites
GROUP BY status
ORDER BY count DESC;

-- Sitios publicados recientemente
SELECT 
    s.name,
    s.domain,
    s.published_at,
    p.email as user_email,
    t.name as template_name
FROM public.sites s
JOIN public.profiles p ON s.user_id = p.id
JOIN public.templates t ON s.template_id = t.id
WHERE s.status = 'published'
ORDER BY s.published_at DESC
LIMIT 10;

-- Sitios de un usuario específico
SELECT 
    s.name,
    s.domain,
    s.status,
    s.created_at,
    t.name as template_name
FROM public.sites s
JOIN public.templates t ON s.template_id = t.id
WHERE s.user_id = 'UUID-DEL-USUARIO' -- Reemplaza con UUID real
ORDER BY s.created_at DESC;

-- Dominios duplicados (para detectar problemas)
SELECT 
    domain,
    COUNT(*) as count
FROM public.sites
WHERE domain IS NOT NULL
GROUP BY domain
HAVING COUNT(*) > 1;

-- ============================================
-- SUSCRIPCIONES
-- ============================================

-- Ver todas las suscripciones activas
SELECT 
    sub.id,
    sub.plan,
    sub.status,
    sub.current_period_start,
    sub.current_period_end,
    p.email,
    p.full_name,
    p.business_name
FROM public.subscriptions sub
JOIN public.profiles p ON sub.user_id = p.id
WHERE sub.status = 'active'
ORDER BY sub.current_period_end;

-- Suscripciones por plan
SELECT 
    plan,
    COUNT(*) as count,
    COUNT(*) FILTER (WHERE status = 'active') as active,
    COUNT(*) FILTER (WHERE status = 'cancelled') as cancelled,
    COUNT(*) FILTER (WHERE status = 'expired') as expired
FROM public.subscriptions
GROUP BY plan
ORDER BY plan;

-- Suscripciones que expiran pronto (próximos 7 días)
SELECT 
    sub.plan,
    sub.current_period_end,
    p.email,
    p.full_name
FROM public.subscriptions sub
JOIN public.profiles p ON sub.user_id = p.id
WHERE sub.status = 'active'
  AND sub.current_period_end < NOW() + INTERVAL '7 days'
ORDER BY sub.current_period_end;

-- Ingresos totales por plan (estimado)
SELECT 
    plan,
    COUNT(*) as subscriptions,
    CASE 
        WHEN plan = 'basic' THEN COUNT(*) * 150
        WHEN plan = 'premium' THEN COUNT(*) * 1000
        WHEN plan = 'custom' THEN COUNT(*) * 3500
    END as estimated_revenue_usd
FROM public.subscriptions
WHERE status = 'active'
GROUP BY plan;

-- ============================================
-- ANALYTICS
-- ============================================

-- Resumen de analytics por sitio (últimos 30 días)
SELECT 
    s.name as site_name,
    s.domain,
    COUNT(a.id) as days_tracked,
    SUM(a.page_views) as total_page_views,
    SUM(a.unique_visitors) as total_unique_visitors,
    SUM(a.conversions) as total_conversions,
    AVG(a.bounce_rate) as avg_bounce_rate,
    AVG(a.avg_session_duration) as avg_session_duration
FROM public.sites s
LEFT JOIN public.analytics a ON s.id = a.site_id
WHERE a.date > NOW() - INTERVAL '30 days'
GROUP BY s.id, s.name, s.domain
ORDER BY total_page_views DESC;

-- Top 10 sitios por tráfico (último mes)
SELECT 
    s.name,
    s.domain,
    SUM(a.page_views) as total_views
FROM public.sites s
JOIN public.analytics a ON s.id = a.site_id
WHERE a.date > NOW() - INTERVAL '30 days'
GROUP BY s.id, s.name, s.domain
ORDER BY total_views DESC
LIMIT 10;

-- Analytics de hoy
SELECT 
    s.name,
    a.page_views,
    a.unique_visitors,
    a.conversions
FROM public.analytics a
JOIN public.sites s ON a.site_id = s.id
WHERE a.date = CURRENT_DATE
ORDER BY a.page_views DESC;

-- ============================================
-- ESTADÍSTICAS GENERALES
-- ============================================

-- Dashboard general del sistema
SELECT 
    (SELECT COUNT(*) FROM auth.users) as total_users,
    (SELECT COUNT(*) FROM public.profiles) as total_profiles,
    (SELECT COUNT(*) FROM public.templates) as total_templates,
    (SELECT COUNT(*) FROM public.sites) as total_sites,
    (SELECT COUNT(*) FROM public.sites WHERE status = 'published') as published_sites,
    (SELECT COUNT(*) FROM public.subscriptions WHERE status = 'active') as active_subscriptions,
    (SELECT SUM(page_views) FROM public.analytics WHERE date > NOW() - INTERVAL '30 days') as total_views_30d;

-- Actividad por mes (últimos 6 meses)
SELECT 
    DATE_TRUNC('month', created_at) as month,
    COUNT(*) as new_sites
FROM public.sites
WHERE created_at > NOW() - INTERVAL '6 months'
GROUP BY month
ORDER BY month DESC;

-- Tasa de conversión de usuarios a sitios publicados
SELECT 
    COUNT(DISTINCT u.id) as total_users,
    COUNT(DISTINCT s.user_id) FILTER (WHERE s.status = 'published') as users_with_published_sites,
    ROUND(
        (COUNT(DISTINCT s.user_id) FILTER (WHERE s.status = 'published')::DECIMAL / 
         COUNT(DISTINCT u.id) * 100), 2
    ) as conversion_rate_percent
FROM auth.users u
LEFT JOIN public.sites s ON u.id = s.user_id;

-- ============================================
-- FUNCIONES ÚTILES DEL SISTEMA
-- ============================================

-- Obtener stats de un usuario específico
SELECT get_user_stats('UUID-DEL-USUARIO');

-- Generar dominio único
SELECT generate_unique_domain('Mi Nueva Empresa Contable');

-- ============================================
-- MANTENIMIENTO Y LIMPIEZA
-- ============================================

-- Borrar sitios en draft sin actividad (más de 90 días)
-- DESCOMENTA SOLO SI ESTÁS SEGURO
-- DELETE FROM public.sites
-- WHERE status = 'draft'
--   AND updated_at < NOW() - INTERVAL '90 days';

-- Borrar usuarios no confirmados antiguos (más de 7 días)
-- DESCOMENTA SOLO SI ESTÁS SEGURO
-- DELETE FROM auth.users
-- WHERE email_confirmed_at IS NULL
--   AND created_at < NOW() - INTERVAL '7 days';

-- Actualizar analytics vacíos
-- UPDATE public.analytics
-- SET page_views = 0, unique_visitors = 0, conversions = 0
-- WHERE page_views IS NULL OR unique_visitors IS NULL OR conversions IS NULL;

-- ============================================
-- BACKUP Y EXPORTACIÓN
-- ============================================

-- Exportar todos los sitios de un usuario
-- COPY (
--     SELECT s.*
--     FROM public.sites s
--     WHERE s.user_id = 'UUID-DEL-USUARIO'
-- ) TO '/tmp/user_sites.csv' WITH CSV HEADER;

-- Exportar estadísticas del último mes
-- COPY (
--     SELECT *
--     FROM public.analytics
--     WHERE date > NOW() - INTERVAL '30 days'
-- ) TO '/tmp/analytics_30d.csv' WITH CSV HEADER;

-- ============================================
-- DEBUGGING
-- ============================================

-- Ver el tamaño de cada tabla
SELECT 
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size,
    pg_total_relation_size(schemaname||'.'||tablename) AS size_bytes
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;

-- Ver conexiones activas
SELECT 
    datname,
    usename,
    application_name,
    client_addr,
    state,
    query_start,
    state_change
FROM pg_stat_activity
WHERE datname = current_database()
ORDER BY query_start DESC;

-- Ver queries lentas recientes
SELECT 
    query,
    calls,
    total_time,
    mean_time,
    max_time
FROM pg_stat_statements
ORDER BY mean_time DESC
LIMIT 10;

-- ============================================
-- FIN DE QUERIES ÚTILES
-- ============================================
