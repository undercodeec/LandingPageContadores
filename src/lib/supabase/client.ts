import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

// Configuración de Supabase
const supabaseUrl = 'https://supabase-accountants-landing.bnex.cloud';
const supabaseAnonKey = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJzdXBhYmFzZSIsImlhdCI6MTc2NTMzNTQ4MCwiZXhwIjo0OTIxMDA5MDgwLCJyb2xlIjoiYW5vbiJ9.y9C_W_g1YVth52av6D1F6gPQMbvWqwldpMfAqMif6og';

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
