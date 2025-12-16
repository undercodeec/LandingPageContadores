import { supabase, handleSupabaseError } from './client';
import type { ProfileInsert } from './types';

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
    // 1. Crear usuario en Supabase Auth (el trigger creará el perfil automáticamente)
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: {
          full_name: data.fullName,
          business_name: data.businessName || '',
        },
      },
    });

    if (authError) throw authError;
    if (!authData.user) throw new Error('No se pudo crear el usuario');

    // 2. Intentar hacer login inmediatamente (sin verificación de email)
    const { data: loginData, error: loginError } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (loginError) {
      console.warn('Login automático falló, pero el usuario fue creado:', loginError.message);
      // Si el login falla, aún retornamos éxito porque el usuario fue creado
      return {
        success: true,
        user: authData.user,
        session: authData.session,
        requiresLogin: true, // Indicar que debe hacer login manual
      };
    }

    return {
      success: true,
      user: authData.user,
      session: loginData.session,
    };
  } catch (error: any) {
    return {
      success: false,
      error: handleSupabaseError(error),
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