import { useState, useEffect } from 'react';
import { Eye, EyeOff, Mail, Lock, ArrowLeft, Loader2, LogIn, Zap, CheckCircle } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loginDemo } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  // Estado para mostrar mensaje de verificación después del registro
  const [verificationMessage, setVerificationMessage] = useState<string | null>(null);
  
  // Capturar el mensaje de registro exitoso
  useEffect(() => {
    const state = location.state as { registrationSuccess?: boolean; message?: string; email?: string } | null;
    if (state?.registrationSuccess && state?.message) {
      setVerificationMessage(state.message);
      // Pre-llenar el email si viene del registro
      if (state.email) {
        setEmail(state.email);
      }
      // Limpiar el state para que no aparezca al recargar
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(email, password);
      
      toast.success('¡Bienvenido de vuelta!');
      
      // Verificar si hay una plantilla pendiente
      const pendingTemplate = localStorage.getItem('pendingTemplate');
      if (pendingTemplate) {
        try {
          const templateData = JSON.parse(pendingTemplate);
          // Limpiar el pendingTemplate
          localStorage.removeItem('pendingTemplate');
          // Navegar al editor con la plantilla
          navigate('/dashboard/sites/new', { 
            state: templateData 
          });
        } catch (error) {
          console.error('Error parsing pending template:', error);
          navigate('/dashboard');
        }
      } else {
        // Redirigir al dashboard después del login
        navigate('/dashboard');
      }
    } catch (error: any) {
      toast.error(error.message || 'Error al iniciar sesión');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoAccess = async () => {
    setIsLoading(true);
    
    try {
      await loginDemo();
      toast.success('¡Acceso demo exitoso! 🎉');
      
      // Verificar si hay una plantilla pendiente
      const pendingTemplate = localStorage.getItem('pendingTemplate');
      if (pendingTemplate) {
        try {
          const templateData = JSON.parse(pendingTemplate);
          localStorage.removeItem('pendingTemplate');
          navigate('/dashboard/sites/new', { state: templateData });
        } catch (error) {
          console.error('Error parsing pending template:', error);
          navigate('/dashboard');
        }
      } else {
        // Redirigir al dashboard después del login demo
        navigate('/dashboard');
      }
    } catch (error: any) {
      toast.error(error.message || 'Error en acceso demo');
      console.error('Demo login error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-block">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              LandingPage.ec
            </h1>
          </Link>
          <p className="text-gray-600 mt-2">Inicia sesión en tu cuenta</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
          {/* Banner de verificación de email */}
          {verificationMessage && (
            <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
                <div className="flex-1">
                  <p className="text-green-800 font-medium text-sm">
                    {verificationMessage}
                  </p>
                  <p className="text-green-600 text-xs mt-1">
                    📧 Revisa tu bandeja de entrada y spam. Después de verificar, podrás iniciar sesión.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setVerificationMessage(null)}
                  className="flex-shrink-0 text-green-400 hover:text-green-600 transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  required
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-11 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                />
                <span className="text-sm text-gray-600">Recordarme</span>
              </label>
              <Link to="/forgot-password" className="text-sm text-teal-600 hover:text-teal-700">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Iniciando sesión...
                </>
              ) : (
                <>
                  <LogIn size={20} />
                  Iniciar Sesión
                </>
              )}
            </button>
          </form>

          {/* Divider con "O" */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">O</span>
            </div>
          </div>

          {/* Botón Acceso Demo */}
          <button
            type="button"
            onClick={handleDemoAccess}
            disabled={isLoading}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl hover:from-purple-700 hover:to-pink-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 opacity-0 group-hover:opacity-20 transition-opacity"></div>
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Accediendo...
              </>
            ) : (
              <>
                <Zap size={20} className="animate-pulse" />
                🚀 Acceso Demo Rápido
              </>
            )}
          </button>

          {/* Info del acceso demo */}
          <div className="mt-3 p-3 bg-purple-50 border border-purple-200 rounded-lg">
            <p className="text-xs text-purple-700 text-center">
              💡 <strong>Acceso instantáneo</strong> sin necesidad de registro. Perfecto para probar todas las funcionalidades.
            </p>
          </div>

          {/* Divider */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-center text-gray-600">
              ¿No tienes una cuenta?{' '}
              <Link to="/register" className="text-teal-600 hover:text-teal-700 font-semibold">
                Regístrate gratis
              </Link>
            </p>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link to="/" className="text-gray-600 hover:text-teal-600 transition-colors inline-flex items-center gap-2">
            <ArrowLeft size={18} />
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}