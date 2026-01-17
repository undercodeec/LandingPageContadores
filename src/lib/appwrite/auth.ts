import { account, handleAppwriteError, databases, DATABASE_ID, COLLECTIONS } from './client';
import { ID, Query } from 'appwrite';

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
  businessName?: string;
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
    // Llamar al backend para crear usuario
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

    // Login automático después del registro
    const session = await account.createEmailPasswordSession(data.email, data.password);

    // TODO: Implementar verificación de email cuando esté configurado SMTP
    // const verificationUrl = `${window.location.origin}/verify-email`;
    // await account.createVerification(verificationUrl);

    return {
      success: true,
      user: result.user,
      session,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || handleAppwriteError(error),
    };
  }
}

// Inicio de sesión
export async function signIn(credentials: LoginCredentials) {
  try {
    // Primero intentar eliminar cualquier sesión activa para evitar el error "session is active"
    try {
      await account.deleteSession('current');
    } catch {
      // Ignorar si no hay sesión activa
    }

    // Crear sesión con email y password
    await account.createEmailPasswordSession(credentials.email, credentials.password);
    
    // Obtener usuario actual
    const user = await account.get();

    // TODO: Habilitar verificación de email cuando esté configurado SMTP
    // if (!user.emailVerification) {
    //   await account.deleteSession('current');
    //   return {
    //     success: false,
    //     error: 'Debes verificar tu email antes de iniciar sesión.',
    //     requiresVerification: true,
    //   };
    // }

    // Obtener perfil del usuario (el ID del documento es el mismo que userId)
    let profile = null;
    try {
      profile = await databases.getDocument(
        DATABASE_ID,
        COLLECTIONS.PROFILES,
        user.$id
      );
    } catch (profileError) {
      console.error('Error fetching profile:', profileError);
    }

    return {
      success: true,
      user,
      session: await account.getSession('current'),
      profile,
    };
  } catch (error: any) {
    return {
      success: false,
      error: handleAppwriteError(error),
    };
  }
}

// Verificar email con el token recibido por email
export async function verifyEmail(userId: string, secret: string) {
  try {
    await account.updateVerification(userId, secret);
    return {
      success: true,
      message: '¡Email verificado exitosamente! Ya puedes iniciar sesión.',
    };
  } catch (error: any) {
    return {
      success: false,
      error: handleAppwriteError(error),
    };
  }
}

// Reenviar email de verificación
export async function resendVerificationEmail() {
  try {
    const verificationUrl = `${window.location.origin}/verify-email`;
    await account.createVerification(verificationUrl);
    return {
      success: true,
      message: 'Email de verificación reenviado. Revisa tu bandeja de entrada.',
    };
  } catch (error: any) {
    return {
      success: false,
      error: handleAppwriteError(error),
    };
  }
}

// Cerrar sesión
export async function signOut() {
  try {
    await account.deleteSession('current');

    return {
      success: true,
    };
  } catch (error: any) {
    return {
      success: false,
      error: handleAppwriteError(error),
    };
  }
}

// Obtener sesión actual
export async function getCurrentSession() {
  try {
    const session = await account.getSession('current');

    return {
      success: true,
      session,
    };
  } catch (error: any) {
    return {
      success: false,
      session: null,
      error: handleAppwriteError(error),
    };
  }
}

// Obtener usuario actual
export async function getCurrentUser() {
  try {
    const user = await account.get();

    if (!user) {
      return { success: true, user: null, profile: null };
    }

    // Obtener perfil (el ID del documento es el mismo que userId)
    let profile = null;
    try {
      profile = await databases.getDocument(
        DATABASE_ID,
        COLLECTIONS.PROFILES,
        user.$id
      );
    } catch (profileError) {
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
      user: null,
      profile: null,
      error: handleAppwriteError(error),
    };
  }
}

// Solicitar restablecimiento de contraseña
export async function resetPassword(data: ResetPasswordData) {
  try {
    await account.createRecovery(
      data.email,
      `${window.location.origin}/reset-password`
    );

    return {
      success: true,
      message: 'Se ha enviado un correo para restablecer tu contraseña',
    };
  } catch (error: any) {
    return {
      success: false,
      error: handleAppwriteError(error),
    };
  }
}

// Actualizar contraseña (después de recovery)
export async function updatePassword(data: UpdatePasswordData) {
  try {
    await account.updatePassword(data.newPassword);

    return {
      success: true,
      message: 'Contraseña actualizada exitosamente',
    };
  } catch (error: any) {
    return {
      success: false,
      error: handleAppwriteError(error),
    };
  }
}

// Actualizar email del usuario
export async function updateEmail(newEmail: string, password: string) {
  try {
    await account.updateEmail(newEmail, password);

    return {
      success: true,
      message: 'Email actualizado exitosamente',
    };
  } catch (error: any) {
    return {
      success: false,
      error: handleAppwriteError(error),
    };
  }
}

// Escuchar cambios en la autenticación (Appwrite no tiene listener nativo)
// Se puede implementar polling o usar realtime subscriptions
export function onAuthStateChange(callback: (event: string, session: any) => void) {
  // Verificar estado inicial
  account.getSession('current')
    .then(session => callback('SIGNED_IN', session))
    .catch(() => callback('SIGNED_OUT', null));
  
  // Retornar función de unsubscribe vacía (compatibilidad)
  return { unsubscribe: () => {} };
}
