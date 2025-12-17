import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { signIn, signUp, signOut, getCurrentUser, onAuthStateChange } from '../lib/supabase/auth';
import { getProfile, updateProfile } from '../lib/supabase/database';
import type { Profile } from '../lib/supabase/types';
import { supabase } from '../lib/supabase/client';

// Tipos
interface User {
  id: string;
  email: string;
  fullName: string;
  businessName?: string; // Ahora es opcional
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginDemo: () => Promise<void>; // Nueva función para modo demo
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (data: Partial<User>) => Promise<void>;
}

interface RegisterData {
  email: string;
  password: string;
  fullName: string;
  businessName?: string; // Ahora es opcional
}

// Contexto
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar usuario desde Supabase al iniciar
  useEffect(() => {
    const loadUser = async () => {
      try {
        setIsLoading(true);
        
        // Primero verificar si hay un usuario demo en localStorage
        const demoUserData = localStorage.getItem('demo_user');
        if (demoUserData) {
          try {
            const parsedDemoUser = JSON.parse(demoUserData);
            setUser(parsedDemoUser.user);
            setProfile(parsedDemoUser.profile);
            setIsLoading(false);
            return;
          } catch (e) {
            console.error('Error parsing demo user:', e);
            localStorage.removeItem('demo_user');
          }
        }
        
        // Verificar sesión actual
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        
        if (sessionError) {
          console.error('Error getting session:', sessionError);
          setIsLoading(false);
          return;
        }
        
        if (!session || !session.user) {
          // No hay sesión activa
          setUser(null);
          setProfile(null);
          setIsLoading(false);
          return;
        }
        
        // Obtener perfil del usuario
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();
        
        if (profileError) {
          console.error('Error loading profile:', profileError);
          // Si el perfil no existe, cerrar sesión
          await supabase.auth.signOut();
          setUser(null);
          setProfile(null);
          setIsLoading(false);
          return;
        }
        
        if (profileData) {
          const userData: User = {
            id: session.user.id,
            email: session.user.email || '',
            fullName: profileData.full_name,
            businessName: profileData.business_name,
            avatar: profileData.avatar_url || undefined,
          };
          
          setUser(userData);
          setProfile(profileData);
        }
      } catch (error) {
        console.error('Error loading user:', error);
        setUser(null);
        setProfile(null);
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();

    // Escuchar cambios en la autenticación
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('Auth state changed:', event);
      
      if (event === 'SIGNED_IN' && session?.user) {
        setIsLoading(true);
        
        try {
          // Obtener perfil
          const { data: profileData, error: profileError } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', session.user.id)
            .single();
          
          if (!profileError && profileData) {
            const userData: User = {
              id: session.user.id,
              email: session.user.email || '',
              fullName: profileData.full_name,
              businessName: profileData.business_name,
              avatar: profileData.avatar_url || undefined,
            };
            
            setUser(userData);
            setProfile(profileData);
          }
        } catch (error) {
          console.error('Error loading profile on sign in:', error);
        } finally {
          setIsLoading(false);
        }
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
        setProfile(null);
        setIsLoading(false);
      } else if (event === 'TOKEN_REFRESHED' && session?.user) {
        // Actualizar datos del usuario cuando se refresca el token
        const { data: profileData } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();
        
        if (profileData) {
          const userData: User = {
            id: session.user.id,
            email: session.user.email || '',
            fullName: profileData.full_name,
            businessName: profileData.business_name,
            avatar: profileData.avatar_url || undefined,
          };
          
          setUser(userData);
          setProfile(profileData);
        }
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Login con Supabase
  const login = async (email: string, password: string) => {
    setIsLoading(true);
    
    try {
      const result = await signIn({ email, password });
      
      if (!result.success) {
        throw new Error(result.error);
      }

      if (result.user && result.profile) {
        const userData: User = {
          id: result.user.id,
          email: result.user.email || '',
          fullName: result.profile.full_name,
          businessName: result.profile.business_name,
          avatar: result.profile.avatar_url || undefined,
        };
        
        setUser(userData);
        setProfile(result.profile);
      }
    } catch (error: any) {
      throw new Error(error.message || 'Error al iniciar sesión');
    } finally {
      setIsLoading(false);
    }
  };

  // Login Demo (Sin Supabase - Solo localStorage)
  const loginDemo = async () => {
    setIsLoading(true);
    
    try {
      // Esperar un poco para simular una llamada al servidor
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Crear usuario demo mock
      const demoUser: User = {
        id: 'demo-user-' + Date.now(),
        email: 'demo@landingpage.ec',
        fullName: 'Usuario Demo',
        businessName: 'Empresa Demo',
        avatar: undefined,
      };
      
      // Crear perfil demo mock
      const demoProfile: Profile = {
        id: demoUser.id,
        full_name: demoUser.fullName,
        business_name: demoUser.businessName || '',
        avatar_url: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      
      // Guardar en localStorage
      localStorage.setItem('demo_user', JSON.stringify({ 
        user: demoUser, 
        profile: demoProfile 
      }));
      
      // Actualizar estado
      setUser(demoUser);
      setProfile(demoProfile);
      
      console.log('✅ Demo login successful - bypassing Supabase');
    } catch (error: any) {
      console.error('Demo login error:', error);
      throw new Error('Error al iniciar sesión demo');
    } finally {
      setIsLoading(false);
    }
  };

  // Register con Supabase
  const register = async (data: RegisterData) => {
    setIsLoading(true);
    
    try {
      const result = await signUp(data);
      
      if (!result.success) {
        throw new Error(result.error);
      }

      // Después del registro, el onAuthStateChange se encargará de actualizar el estado
      // No necesitamos hacer getCurrentUser aquí
    } catch (error: any) {
      throw new Error(error.message || 'Error al registrar usuario');
    } finally {
      setIsLoading(false);
    }
  };

  // Logout con Supabase
  const logout = async () => {
    try {
      await signOut();
      setUser(null);
      setProfile(null);
      // Limpiar usuario demo de localStorage
      localStorage.removeItem('demo_user');
    } catch (error: any) {
      console.error('Error al cerrar sesión:', error);
      throw new Error(error.message || 'Error al cerrar sesión');
    }
  };

  // Update User
  const updateUser = async (data: Partial<User>) => {
    if (!user || !profile) return;
    
    try {
      // Verificar si es usuario demo
      const demoUserData = localStorage.getItem('demo_user');
      if (demoUserData) {
        // Modo demo - actualizar solo en localStorage
        const updatedUser: User = {
          ...user,
          fullName: data.fullName || user.fullName,
          businessName: data.businessName !== undefined ? data.businessName : user.businessName,
          avatar: data.avatar !== undefined ? data.avatar : user.avatar,
        };
        
        const updatedProfile: Profile = {
          ...profile,
          full_name: updatedUser.fullName,
          business_name: updatedUser.businessName || '',
          avatar_url: updatedUser.avatar || null,
          updated_at: new Date().toISOString(),
        };
        
        localStorage.setItem('demo_user', JSON.stringify({
          user: updatedUser,
          profile: updatedProfile
        }));
        
        setUser(updatedUser);
        setProfile(updatedProfile);
        
        console.log('✅ Demo user updated in localStorage');
        return;
      }
      
      // Usuario real de Supabase
      const updates: any = {};
      
      if (data.fullName) updates.full_name = data.fullName;
      if (data.businessName) updates.business_name = data.businessName;
      if (data.avatar !== undefined) updates.avatar_url = data.avatar;
      
      const result = await updateProfile(user.id, updates);
      
      if (result.success && result.data) {
        const updatedUser: User = {
          ...user,
          fullName: result.data.full_name,
          businessName: result.data.business_name,
          avatar: result.data.avatar_url || undefined,
        };
        
        setUser(updatedUser);
        setProfile(result.data);
      }
    } catch (error: any) {
      console.error('Error updating user:', error);
      throw new Error(error.message || 'Error al actualizar usuario');
    }
  };

  const value = {
    user,
    profile,
    isAuthenticated: !!user,
    isLoading,
    login,
    loginDemo,
    register,
    logout,
    updateUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Hook personalizado
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}