import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

// ✅ Configuración de Supabase usando variables de entorno
// Las credenciales se cargan desde .env (solo claves públicas)
const supabaseUrl = 
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_URL) || 
  'https://supabase-accountants-landing.bnex.cloud';

// NOTA: Este es el ANON KEY (clave pública para el cliente)
// NUNCA uses el SERVICE_ROLE_KEY en el código del cliente por seguridad
const supabaseAnonKey = 
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_ANON_KEY) || 
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlLWFjY291bnRhbnRzLWxhbmRpbmciLCJpYXQiOjE3NjYxMzA0OTksImV4cCI6MjA4MTQ5MDQ5OX0.ewm8DZpNeAn4Px962DBZh5S79vPOFDOIijFZ3odrXh4';

// Crear cliente de Supabase
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
  },
});

// Helper para manejar errores de Supabase
export function handleSupabaseError(error: any) {
  console.error('Supabase error:', error);
  
  if (error.message) {
    // Traducir mensajes comunes al español
    const errorMessages: Record<string, string> = {
      'Invalid login credentials': 'Credenciales de inicio de sesión inválidas',
      'Email not confirmed': 'Email no confirmado',
      'User already registered': 'El usuario ya está registrado',
      'Invalid email': 'Email inválido',
      'Password should be at least 6 characters': 'La contraseña debe tener al menos 6 caracteres',
    };
    
    return errorMessages[error.message] || error.message;
  }
  
  return 'Ha ocurrido un error. Por favor, intenta de nuevo.';
}

// Tipos de eventos de autenticación
export type AuthEvent = 
  | 'SIGNED_IN'
  | 'SIGNED_OUT'
  | 'TOKEN_REFRESHED'
  | 'USER_UPDATED'
  | 'PASSWORD_RECOVERY';