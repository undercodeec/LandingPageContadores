import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { signIn, signUp, signOut, getCurrentUser, onAuthStateChange, account, databases, DATABASE_ID, COLLECTIONS } from '../lib/appwrite';
import { getProfile, updateProfile } from '../lib/appwrite/database';
import { Query } from 'appwrite';

// Tipos
interface User {
  id: string;
  email: string;
  fullName: string;
  businessName?: string;
  avatar?: string;
}

interface Profile {
  $id: string;
  user_id: string;
  full_name: string;
  business_name: string;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginDemo: () => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (data: Partial<User>) => Promise<void>;
}

interface RegisterData {
  email: string;
  password: string;
  fullName: string;
  businessName?: string;
}

// Contexto
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar usuario desde Appwrite al iniciar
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
        
        // Verificar sesión actual en Appwrite
        try {
          const currentUser = await account.get();
          
          if (!currentUser) {
            setUser(null);
            setProfile(null);
            setIsLoading(false);
            return;
          }
          
          // Obtener perfil del usuario
          const profileDocs = await databases.listDocuments(
            DATABASE_ID,
            COLLECTIONS.PROFILES,
            [Query.equal('user_id', currentUser.$id)]
          );
          
          const profileData = profileDocs.documents[0] as unknown as Profile;
          
          if (!profileData) {
            console.error('Error loading profile: no profile found');
            await account.deleteSession('current');
            setUser(null);
            setProfile(null);
            setIsLoading(false);
            return;
          }
          
          const userData: User = {
            id: currentUser.$id,
            email: currentUser.email || '',
            fullName: profileData.full_name,
            businessName: profileData.business_name,
            avatar: profileData.avatar_url || undefined,
          };
          
          setUser(userData);
          setProfile(profileData);
        } catch (error: any) {
          // No session - user is logged out
          setUser(null);
          setProfile(null);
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
  }, []);

  // Login con Appwrite
  const login = async (email: string, password: string) => {
    setIsLoading(true);
    
    try {
      const result = await signIn({ email, password });
      
      if (!result.success) {
        throw new Error(result.error);
      }

      if (result.user && result.profile) {
        const userData: User = {
          id: result.user.$id,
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

  // Login Demo (Sin Appwrite - Solo localStorage)
  const loginDemo = async () => {
    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const demoUser: User = {
        id: 'demo-user-' + Date.now(),
        email: 'demo@landingpage.ec',
        fullName: 'Usuario Demo',
        businessName: 'Empresa Demo',
        avatar: undefined,
      };
      
      const demoProfile: Profile = {
        $id: demoUser.id,
        user_id: demoUser.id,
        full_name: demoUser.fullName,
        business_name: demoUser.businessName || '',
        avatar_url: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      
      localStorage.setItem('demo_user', JSON.stringify({ 
        user: demoUser, 
        profile: demoProfile 
      }));
      
      setUser(demoUser);
      setProfile(demoProfile);
      
      console.log('✅ Demo login successful - bypassing Appwrite');
    } catch (error: any) {
      console.error('Demo login error:', error);
      throw new Error('Error al iniciar sesión demo');
    } finally {
      setIsLoading(false);
    }
  };

  // Register con Appwrite
  const register = async (data: RegisterData) => {
    setIsLoading(true);
    
    try {
      const result = await signUp(data);
      
      if (!result.success) {
        throw new Error(result.error);
      }
    } catch (error: any) {
      throw new Error(error.message || 'Error al registrar usuario');
    } finally {
      setIsLoading(false);
    }
  };

  // Logout con Appwrite
  const logout = async () => {
    try {
      await signOut();
      setUser(null);
      setProfile(null);
      localStorage.removeItem('demo_user');
    } catch (error: any) {
      console.error('Error al cerrar sesión:', error);
      throw new Error(error.message || 'Error al cerrar sesión');
    }
  };

  // Update User
  const updateUserHandler = async (data: Partial<User>) => {
    if (!user || !profile) return;
    
    try {
      const demoUserData = localStorage.getItem('demo_user');
      if (demoUserData) {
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
        setProfile(result.data as unknown as Profile);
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
    updateUser: updateUserHandler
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