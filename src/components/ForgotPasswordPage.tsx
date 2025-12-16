import { useState } from 'react';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { resetPassword } from '../lib/supabase/auth';
import { toast } from 'sonner';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const result = await resetPassword({ email });
      
      if (result.success) {
        setIsSuccess(true);
        toast.success(result.message || 'Correo enviado exitosamente');
      } else {
        toast.error(result.error || 'Error al enviar el correo');
      }
    } catch (error: any) {
      toast.error('Error al enviar el correo de recuperación');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setIsLoading(true);
    
    try {
      const result = await resetPassword({ email });
      
      if (result.success) {
        toast.success('Correo reenviado exitosamente');
      } else {
        toast.error(result.error || 'Error al reenviar el correo');
      }
    } catch (error) {
      toast.error('Error al reenviar el correo');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
      {/* Back to Login */}
      <Link 
        to="/login"
        className="absolute top-6 left-6 flex items-center gap-2 text-gray-600 hover:text-teal-600 transition-colors z-10"
      >
        <ArrowLeft size={20} />
        <span>Volver al inicio de sesión</span>
      </Link>

      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          {!isSuccess ? (
            <>
              {/* Logo/Brand */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  ¿Olvidaste tu contraseña?
                </h1>
                <p className="text-gray-600">
                  No te preocupes, te enviaremos instrucciones para recuperarla
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Correo electrónico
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
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <p className="mt-2 text-sm text-gray-500">
                    Ingresa el email asociado a tu cuenta
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Enviando...' : 'Enviar Instrucciones'}
                </button>
              </form>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">O</span>
                </div>
              </div>

              {/* Back to Login Link */}
              <div className="text-center">
                <Link 
                  to="/login" 
                  className="text-teal-600 hover:text-teal-700 font-semibold transition-colors inline-flex items-center gap-2"
                >
                  <ArrowLeft size={16} />
                  Volver al inicio de sesión
                </Link>
              </div>
            </>
          ) : (
            <>
              {/* Success State */}
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  ¡Revisa tu correo!
                </h2>
                <p className="text-gray-600 mb-6">
                  Te hemos enviado un enlace de recuperación a:
                </p>
                <div className="bg-teal-50 border border-teal-200 rounded-lg p-4 mb-6">
                  <p className="font-semibold text-teal-900">{email}</p>
                </div>

                {/* Instructions */}
                <div className="bg-gray-50 rounded-xl p-6 mb-6 text-left">
                  <h3 className="font-semibold text-gray-900 mb-3">Pasos a seguir:</h3>
                  <ol className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="flex-shrink-0 w-5 h-5 bg-teal-600 text-white rounded-full flex items-center justify-center text-xs font-bold">1</span>
                      <span>Revisa tu bandeja de entrada y spam</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="flex-shrink-0 w-5 h-5 bg-teal-600 text-white rounded-full flex items-center justify-center text-xs font-bold">2</span>
                      <span>Haz clic en el enlace de recuperación</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="flex-shrink-0 w-5 h-5 bg-teal-600 text-white rounded-full flex items-center justify-center text-xs font-bold">3</span>
                      <span>Crea una nueva contraseña segura</span>
                    </li>
                  </ol>
                </div>

                {/* Resend */}
                <div className="space-y-3">
                  <p className="text-sm text-gray-600">
                    ¿No recibiste el correo?
                  </p>
                  <button
                    onClick={handleResend}
                    disabled={isLoading}
                    className="w-full py-3 border-2 border-teal-600 text-teal-600 rounded-lg font-semibold hover:bg-teal-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? 'Reenviando...' : 'Reenviar Correo'}
                  </button>
                </div>

                {/* Back to Login */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <Link 
                    to="/login" 
                    className="text-gray-600 hover:text-teal-600 transition-colors inline-flex items-center gap-2"
                  >
                    <ArrowLeft size={16} />
                    Volver al inicio de sesión
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Help Text */}
        <div className="mt-6 text-center space-y-2">
          <p className="text-sm text-gray-500">
            🔒 El enlace expirará en 24 horas por seguridad
          </p>
          {!isSuccess && (
            <p className="text-sm text-gray-500">
              ¿Necesitas ayuda? <a href="mailto:soporte@landingpage.ec" className="text-teal-600 hover:text-teal-700 font-semibold">Contáctanos</a>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}