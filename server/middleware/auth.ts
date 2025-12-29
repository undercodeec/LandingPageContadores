import { Request, Response, NextFunction } from 'express';
import { createClient, SupabaseClient, User } from '@supabase/supabase-js';

// Extend Express Request type to include user and supabase client
declare global {
    namespace Express {
        interface Request {
            user?: User;
            supabase?: SupabaseClient;
        }
    }
}

export const requireAuth = async (req: Request, res: Response, next: NextFunction) => {
    console.log(`🔒 Checking Auth for: ${req.method} ${req.path}`);
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            console.warn('⚠️ No Auth Header provided');
            return res.status(401).json({
                success: false,
                error: 'No se proporcionó token de autorización'
            });
        }

        // El formato debe ser "Bearer <token>"
        const token = authHeader.replace('Bearer ', '');

        // Crear cliente de Supabase con el contexto del usuario
        // Usamos ANON_KEY pero pasamos el token en los headers globales
        // Esto hace que Supabase aplique las reglas RLS para ESTE usuario
        const supabaseUrl = process.env.SUPABASE_URL!;
        const supabaseAnonKey = process.env.SUPABASE_ANON_KEY!; // Usar ANON key, no Service Role

        if (!supabaseUrl || !supabaseAnonKey) {
            console.error('Faltan variables de entorno SUPABASE_URL o SUPABASE_ANON_KEY');
            return res.status(500).json({ success: false, error: 'Error de configuración del servidor' });
        }

        const supabase = createClient(supabaseUrl, supabaseAnonKey, {
            global: {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            },
            auth: {
                persistSession: false,
                autoRefreshToken: false,
            }
        });

        // Verificar que el token sea válido obteniendo el usuario
        const { data: { user }, error } = await supabase.auth.getUser();

        if (error || !user) {
            console.warn('⚠️ Auth Verification Failed:', error?.message);
            return res.status(401).json({
                success: false,
                error: 'Token inválido o expirado'
            });
        }

        // Adjuntar usuario y cliente a la request
        req.user = user;
        req.supabase = supabase;

        next();
    } catch (error) {
        console.error('Error en middleware de autenticación:', error);
        res.status(500).json({
            success: false,
            error: 'Error interno de autenticación'
        });
    }
};
