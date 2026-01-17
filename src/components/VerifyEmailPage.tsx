import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { verifyEmail } from '../lib/appwrite';
import { Loader2, CheckCircle, XCircle, ArrowLeft, Mail } from 'lucide-react';

type VerificationStatus = 'loading' | 'success' | 'error';

export function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<VerificationStatus>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const userId = searchParams.get('userId');
    const secret = searchParams.get('secret');

    if (!userId || !secret) {
      setStatus('error');
      setMessage('Link de verificación inválido. Por favor solicita un nuevo email de verificación.');
      return;
    }

    const verify = async () => {
      const result = await verifyEmail(userId, secret);
      
      if (result.success) {
        setStatus('success');
        setMessage(result.message || '¡Email verificado exitosamente!');
        // Redirigir al login después de 3 segundos
        setTimeout(() => {
          navigate('/login', { 
            state: { 
              message: '¡Email verificado! Ya puedes iniciar sesión.',
              verified: true 
            } 
          });
        }, 3000);
      } else {
        setStatus('error');
        setMessage(result.error || 'Error al verificar el email. El link puede haber expirado.');
      }
    };

    verify();
  }, [searchParams, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50 flex items-center justify-center p-4">
      {/* Back to Home */}
      <Link 
        to="/"
        className="absolute top-6 left-6 flex items-center gap-2 text-gray-600 hover:text-teal-600 transition-colors z-10"
      >
        <ArrowLeft size={20} />
        <span>Volver al inicio</span>
      </Link>

      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 text-center">
          {/* Logo */}
          <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-6">
            LandingPage.ec
          </h1>

          {/* Loading State */}
          {status === 'loading' && (
            <div className="py-8">
              <Loader2 className="w-16 h-16 text-teal-500 animate-spin mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Verificando tu email...
              </h2>
              <p className="text-gray-600">
                Por favor espera un momento.
              </p>
            </div>
          )}

          {/* Success State */}
          {status === 'success' && (
            <div className="py-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                ¡Verificación exitosa!
              </h2>
              <p className="text-gray-600 mb-4">
                {message}
              </p>
              <p className="text-sm text-gray-500">
                Serás redirigido al inicio de sesión en unos segundos...
              </p>
              <Link 
                to="/login"
                className="inline-block mt-4 px-6 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Ir a Iniciar Sesión
              </Link>
            </div>
          )}

          {/* Error State */}
          {status === 'error' && (
            <div className="py-8">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <XCircle className="w-12 h-12 text-red-500" />
              </div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Error de verificación
              </h2>
              <p className="text-gray-600 mb-6">
                {message}
              </p>
              <div className="space-y-3">
                <Link 
                  to="/login"
                  className="inline-block w-full px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Ir a Iniciar Sesión
                </Link>
                <Link 
                  to="/register"
                  className="inline-block w-full px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
                >
                  Crear nueva cuenta
                </Link>
              </div>
            </div>
          )}

          {/* Email Icon Footer */}
          <div className="mt-6 pt-6 border-t border-gray-100">
            <div className="flex items-center justify-center gap-2 text-gray-500">
              <Mail size={16} />
              <span className="text-sm">Verificación de email</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
