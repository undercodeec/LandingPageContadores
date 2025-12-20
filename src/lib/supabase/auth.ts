import { supabase, handleSupabaseError } from './client';
import type { ProfileInsert } from './types';

// URL del backend API
const API_URL = 
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) || 
  'http://localhost:3001';

// Tipos para las funciones de autenticación
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  fullName: string;
  businessName?: string; // Ahora es opcional
}

export interface ResetPasswordData {
  email: string;
}

export interface UpdatePasswordData {
  newPassword: string;
}

// Registro de nuevo usuario
export async function signUp(data: RegisterData) {
  try {
    // ✅ Llamar al backend para crear usuario con SERVICE_ROLE_KEY
    // Esto evita exponer la clave privada en el frontend
    const response = await fetch(`${API_URL}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: data.email,
        password: data.password,
        fullName: data.fullName,
        businessName: data.businessName || '',
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || 'Error al registrar usuario');
    }

    // 2. Hacer login automático con las credenciales
    const { data: loginData, error: loginError } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (loginError) {
      console.warn('Login automático falló, pero el usuario fue creado:', loginError.message);
      return {
        success: true,
        user: result.user,
        session: null,
        requiresLogin: true,
      };
    }

    return {
      success: true,
      user: result.user,
      session: loginData.session,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || handleSupabaseError(error),
    };
  }
}

// Inicio de sesión
export async function signIn(credentials: LoginCredentials) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: credentials.email,
      password: credentials.password,
    });

    if (error) throw error;
    if (!data.user) throw new Error('No se pudo iniciar sesión');

    // Obtener perfil del usuario
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .single();

    if (profileError) {
      console.error('Error fetching profile:', profileError);
    }

    return {
      success: true,
      user: data.user,
      session: data.session,
      profile,
    };
  } catch (error: any) {
    return {
      success: false,
      error: handleSupabaseError(error),
    };
  }
}

// Cerrar sesión
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;

    return {
      success: true,
    };
  } catch (error: any) {
    return {
      success: false,
      error: handleSupabaseError(error),
    };
  }
}

// Obtener sesión actual
export async function getCurrentSession() {
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;

    return {
      success: true,
      session: data.session,
    };
  } catch (error: any) {
    return {
      success: false,
      error: handleSupabaseError(error),
    };
  }
}

// Obtener usuario actual
export async function getCurrentUser() {
  try {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;

    if (!user) {
      return { success: true, user: null, profile: null };
    }

    // Obtener perfil
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (profileError) {
      console.error('Error fetching profile:', profileError);
    }

    return {
      success: true,
      user,
      profile,
    };
  } catch (error: any) {
    return {
      success: false,
      error: handleSupabaseError(error),
    };
  }
}

// Solicitar restablecimiento de contraseña
export async function resetPassword(data: ResetPasswordData) {
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(data.email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) throw error;

    return {
      success: true,
      message: 'Se ha enviado un correo para restablecer tu contraseña',
    };
  } catch (error: any) {
    return {
      success: false,
      error: handleSupabaseError(error),
    };
  }
}

// Actualizar contraseña
export async function updatePassword(data: UpdatePasswordData) {
  try {
    const { error } = await supabase.auth.updateUser({
      password: data.newPassword,
    });

    if (error) throw error;

    return {
      success: true,
      message: 'Contraseña actualizada exitosamente',
    };
  } catch (error: any) {
    return {
      success: false,
      error: handleSupabaseError(error),
    };
  }
}

// Actualizar email del usuario
export async function updateEmail(newEmail: string) {
  try {
    const { error } = await supabase.auth.updateUser({
      email: newEmail,
    });

    if (error) throw error;

    return {
      success: true,
      message: 'Se ha enviado un correo de confirmación a tu nueva dirección',
    };
  } catch (error: any) {
    return {
      success: false,
      error: handleSupabaseError(error),
    };
  }
}

// Escuchar cambios en la autenticación
export function onAuthStateChange(callback: (event: string, session: any) => void) {
  const { data } = supabase.auth.onAuthStateChange(callback);
  return data.subscription;
}