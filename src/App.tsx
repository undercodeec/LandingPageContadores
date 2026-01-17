import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { ChatWidgetProvider } from './contexts/ChatWidgetContext';
import { PrivateRoute } from './components/routing/PrivateRoute';
import { PublicRoute } from './components/routing/PublicRoute';
import { SplashScreen } from './components/SplashScreen';
import { ScrollToTop } from './components/ScrollToTop';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { RegisterPage } from './components/RegisterPage';
import { ForgotPasswordPage } from './components/ForgotPasswordPage';
import { ResetPasswordPage } from './components/ResetPasswordPage';
import { VerifyEmailPage } from './components/VerifyEmailPage';
import { DashboardPage } from './components/dashboard/DashboardPage';
import { SitesPage } from './components/dashboard/SitesPage';
import { EditSitePage } from './components/dashboard/EditSitePage';
import { TemplatesPage } from './components/dashboard/TemplatesPage';
import { TemplateEditorPage } from './components/dashboard/TemplateEditorPage';
import { SettingsPage } from './components/dashboard/SettingsPage';
import { SubscriptionManagePage } from './components/dashboard/SubscriptionManagePage';
import { CheckoutPage } from './components/checkout/CheckoutPage';
import { PaymentSuccessPage } from './components/checkout/PaymentSuccessPage';
import { PaymentCancelPage } from './components/checkout/PaymentCancelPage';
import { NotFoundPage } from './components/NotFoundPage';
import TestModernMinimalist from './test-modern-minimalist';
import { PreviewTemplate } from './pages/PreviewTemplate';
import { PublishConfig } from './pages/PublishConfig';
import { ChatWidget } from './components/ChatWidget';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [splashComplete, setSplashComplete] = useState(false);

  const handleSplashComplete = () => {
    setShowSplash(false);
    setSplashComplete(true);
  };

  return (
    <>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      
      <div style={{ opacity: showSplash ? 0 : 1, transition: 'opacity 0.3s ease-in' }}>
        <ChatWidgetProvider>
          <AuthProvider>
            <Router>
              {/* Scroll to top on route change with preloader */}
              <ScrollToTop />
              
              <Routes>
                {/* Public Routes - Everyone can access */}
                <Route path="/" element={<LandingPage onSplashComplete={splashComplete} />} />
                
                {/* Template Preview Test Route */}
                <Route path="/test/modern-minimalist" element={<TestModernMinimalist />} />
                
                {/* Auth Routes - Redirect to dashboard if already logged in */}
                <Route 
                  path="/login" 
                  element={
                    <PublicRoute>
                      <LoginPage />
                    </PublicRoute>
                  } 
                />
                <Route 
                  path="/register" 
                  element={
                    <PublicRoute>
                      <RegisterPage />
                    </PublicRoute>
                  } 
                />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/reset-password" element={<ResetPasswordPage />} />
                <Route path="/verify-email" element={<VerifyEmailPage />} />
                
                {/* Checkout Routes */}
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/payment-success" element={<PaymentSuccessPage />} />
                <Route path="/checkout/success" element={<PaymentSuccessPage />} />
                <Route path="/payment-cancel" element={<PaymentCancelPage />} />
                <Route path="/checkout/cancel" element={<PaymentCancelPage />} />
                
                {/* Private Routes - Only accessible when logged in */}
                <Route 
                  path="/dashboard" 
                  element={
                    <PrivateRoute>
                      <DashboardPage />
                    </PrivateRoute>
                  } 
                />
                <Route 
                  path="/dashboard/sites" 
                  element={
                    <PrivateRoute>
                      <SitesPage />
                    </PrivateRoute>
                  } 
                />
                <Route 
                  path="/dashboard/sites/:id/edit" 
                  element={
                    <PrivateRoute>
                      <EditSitePage />
                    </PrivateRoute>
                  } 
                />
                <Route 
                  path="/dashboard/templates" 
                  element={
                    <PrivateRoute>
                      <TemplatesPage />
                    </PrivateRoute>
                  } 
                />
                <Route 
                  path="/dashboard/templates/:id/edit" 
                  element={
                    <PrivateRoute>
                      <TemplateEditorPage />
                    </PrivateRoute>
                  } 
                />
                <Route 
                  path="/dashboard/settings" 
                  element={
                    <PrivateRoute>
                      <SettingsPage />
                    </PrivateRoute>
                  } 
                />
                <Route 
                  path="/dashboard/subscription" 
                  element={
                    <PrivateRoute>
                      <SubscriptionManagePage />
                    </PrivateRoute>
                  } 
                />
                
                {/* Template Editor - Preview & Publish Routes */}
                <Route 
                  path="/preview-template" 
                  element={
                    <PrivateRoute>
                      <PreviewTemplate />
                    </PrivateRoute>
                  } 
                />
                <Route 
                  path="/publish-config" 
                  element={
                    <PrivateRoute>
                      <PublishConfig />
                    </PrivateRoute>
                  } 
                />
                
                {/* 404 - Not Found */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
              
              {/* Chat Widget Global - Disponible en todas las páginas */}
              <ChatWidget onSplashComplete={splashComplete} />
            </Router>
          </AuthProvider>
        </ChatWidgetProvider>
      </div>
    </>
  );
}