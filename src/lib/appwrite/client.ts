import { Client, Account, Databases, Storage } from 'appwrite';

// ✅ Configuración de Appwrite usando variables de entorno
const endpoint = 
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_APPWRITE_ENDPOINT) || 
  'https://appwrite-landing-36dbcbba950901e9.bnex.cloud/v1';

const projectId = 
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_APPWRITE_PROJECT_ID) || 
  '6965ad1f002dda3bbcd2';

// IDs de la base de datos y colecciones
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

// Crear cliente de Appwrite
const client = new Client();
client.setEndpoint(endpoint).setProject(projectId);

// Exportar servicios
export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
export { client };

// Helper para manejar errores de Appwrite
export function handleAppwriteError(error: any): string {
  console.error('Appwrite error:', error);
  
  if (error.message) {
    // Traducir mensajes comunes al español
    const errorMessages: Record<string, string> = {
      'Invalid credentials': 'Credenciales de inicio de sesión inválidas',
      'Invalid credentials. Please check the email and password.': 'Credenciales inválidas. Por favor verifica el email y contraseña.',
      'User already exists': 'El usuario ya está registrado',
      'Invalid email': 'Email inválido',
      'Password must be at least 8 characters': 'La contraseña debe tener al menos 8 caracteres',
      'Rate limit exceeded': 'Demasiados intentos. Por favor espera un momento.',
      'User not found': 'Usuario no encontrado',
    };
    
    return errorMessages[error.message] || error.message;
  }
  
  return 'Ha ocurrido un error. Por favor, intenta de nuevo.';
}

// Tipos de eventos de autenticación
export type AuthEvent = 
  | 'SIGNED_IN'
  | 'SIGNED_OUT'
  | 'SESSION_CREATED'
  | 'SESSION_DELETED';
