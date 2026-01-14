import { Request, Response, NextFunction } from 'express';
import { Client, Account, Databases, Users, Storage } from 'node-appwrite';
import dotenv from 'dotenv';

// Cargar variables de entorno ANTES de usarlas
dotenv.config();

// Appwrite configuration
const APPWRITE_ENDPOINT = process.env.APPWRITE_ENDPOINT || 'https://appwrite-landing-36dbcbba950901e9.bnex.cloud/v1';
const APPWRITE_PROJECT_ID = process.env.APPWRITE_PROJECT_ID || '6965ad1f002dda3bbcd2';
const APPWRITE_API_KEY = process.env.APPWRITE_API_KEY;
export const DATABASE_ID = '6966bdcb000665fab3be';

export const COLLECTIONS = {
    PROFILES: 'profiles',
    LANDING_PAGES: 'landing_pages',
    PUBLISHED_SITES: 'published_sites',
    TEMPLATES: 'templates',
    TEMPLATE_VERSIONS: 'template_versions',
    SUBSCRIPTIONS: 'subscriptions',
    PAYMENTS: 'payments',
} as const;

export const BUCKETS = {
    SITE_BUILDS: 'site-builds',
    USER_MEDIA: 'user-media',
} as const;

// Admin client with API key (for server-side operations)
const adminClient = new Client()
    .setEndpoint(APPWRITE_ENDPOINT)
    .setProject(APPWRITE_PROJECT_ID);

if (APPWRITE_API_KEY) {
    adminClient.setKey(APPWRITE_API_KEY);
    console.log('🔑 API Key cargada correctamente');
} else {
    console.error('❌ APPWRITE_API_KEY no encontrada en variables de entorno');
}

export const adminDatabases = new Databases(adminClient);
export const adminUsers = new Users(adminClient);
export const adminStorage = new Storage(adminClient);

// Appwrite User type
interface AppwriteUser {
    $id: string;
    email: string;
    name: string;
    [key: string]: any;
}

// Extend Express Request type
declare global {
    namespace Express {
        interface Request {
            user?: AppwriteUser;
            databases?: Databases;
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

        // El formato debe ser "Bearer <jwt>"
        const jwt = authHeader.replace('Bearer ', '');

        if (!jwt) {
            return res.status(401).json({
                success: false,
                error: 'Token de autorización inválido'
            });
        }

        // Crear cliente de Appwrite con JWT del usuario
        const userClient = new Client()
            .setEndpoint(APPWRITE_ENDPOINT)
            .setProject(APPWRITE_PROJECT_ID)
            .setJWT(jwt);

        const account = new Account(userClient);
        const databases = new Databases(userClient);

        try {
            // Verificar que el JWT sea válido obteniendo el usuario
            const user = await account.get();

            if (!user) {
                console.warn('⚠️ Auth Verification Failed: No user');
                return res.status(401).json({
                    success: false,
                    error: 'Token inválido o expirado'
                });
            }

            // Adjuntar usuario y cliente a la request
            req.user = {
                $id: user.$id,
                email: user.email,
                name: user.name,
            };
            req.databases = databases;

            console.log(`✅ Auth verified for user: ${user.email}`);
            next();
        } catch (authError: any) {
            console.warn('⚠️ Auth Verification Failed:', authError.message);
            return res.status(401).json({
                success: false,
                error: 'Token inválido o expirado'
            });
        }
    } catch (error) {
        console.error('Error en middleware de autenticación:', error);
        res.status(500).json({
            success: false,
            error: 'Error interno de autenticación'
        });
    }
};
