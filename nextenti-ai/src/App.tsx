import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { ForgotPassword } from './components/ForgotPassword';
import { Dashboard } from './components/Dashboard';
import { LandingPage } from './components/LandingPage';
import { Onboarding } from './components/Onboarding';
import { AuthView } from './types';
import { Loader2, ShieldAlert, LogOut, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const AppContent: React.FC = () => {
  const { user, profile, loading, logout } = useAuth();
  const [currentView, setCurrentView] = useState<AuthView>('LOGIN');
  const [showLanding, setShowLanding] = useState(true);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 text-slate-900">
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex items-center justify-center w-16 h-16 rounded-full bg-indigo-50 border border-indigo-100 shadow-sm mb-4"
        >
          <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
        </motion.div>
        <p className="font-sans font-semibold text-slate-600 tracking-wide select-none animate-pulse text-xs uppercase font-mono">
          Connecting to NEXTENTI AI Secure Gateway...
        </p>
      </div>
    );
  }

  // If already authenticated: check onboarding coordinates
  if (user && profile) {
    if (!profile.completedOnboarding) {
      return (
        <ProtectedRoute fallback={<div>Error locking session. Reloading required.</div>}>
          <Onboarding onComplete={() => {}} />
        </ProtectedRoute>
      );
    }
    
    return (
      <ProtectedRoute fallback={<div>Error locking session. Reloading required.</div>}>
        <Dashboard />
      </ProtectedRoute>
    );
  }

  // If authenticated but database sync fails (VPN or firewall issues)
  if (user && !profile) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-200/20 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-300/10 blur-3xl pointer-events-none"></div>

        <div className="w-full max-w-md bg-white border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-100 p-8 z-10 text-center">
          <div className="w-14 h-14 rounded-full bg-amber-50 border border-amber-100 flex items-center justify-center mx-auto mb-4 text-amber-600">
            <ShieldAlert className="w-7 h-7" />
          </div>
          
          <h2 className="font-sans font-extrabold text-xl text-slate-900 tracking-tight">
            Database Sync Warning
          </h2>
          
          <p className="text-xs text-slate-500 mt-2.5 leading-relaxed font-sans font-medium">
            Your session is authenticated, but NEXTENTI was unable to retrieve your profile from Cloud Firestore.
          </p>
          
          <p className="text-xs text-slate-400 mt-2 leading-relaxed bg-slate-50 border border-slate-100 rounded-lg p-3 text-left">
            This typically occurs if:
            <br />• An enterprise firewall/VPN blocks Firestore gRPC web socket channels.
            <br />• Your web client is offline.
            <br />• Your database instance is still updating.
          </p>

          <div className="mt-6 flex flex-col gap-2.5">
            <button
              onClick={() => window.location.reload()}
              className="w-full bg-slate-900 hover:bg-slate-850 text-white font-semibold text-xs py-2.5 rounded-xl transition-all shadow-sm active:scale-98 cursor-pointer"
            >
              Retry Sync Connection
            </button>
            <button
              onClick={() => logout()}
              className="w-full bg-white hover:bg-slate-50 text-slate-755 border border-slate-250 font-semibold text-xs py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out & Go Back</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // If unauthenticated: display landing page by default
  if (showLanding) {
    return (
      <LandingPage 
        onGetStarted={() => {
          setShowLanding(false);
          setCurrentView('LOGIN');
        }} 
      />
    );
  }

  // Switch to clean viewport styling for credentials verification cards
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative ambient blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-200/20 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-300/10 blur-3xl pointer-events-none"></div>
      
      <div className="w-full max-w-md z-10 flex flex-col items-center space-y-6">
        <AnimatePresence mode="wait">
          {currentView === 'LOGIN' && (
            <motion.div
              key="login-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="w-full flex justify-center"
            >
              <Login onSwitchView={setCurrentView} />
            </motion.div>
          )}

          {currentView === 'REGISTER' && (
            <motion.div
              key="register-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="w-full flex justify-center"
            >
              <Register onSwitchView={setCurrentView} />
            </motion.div>
          )}

          {currentView === 'FORGOT_PASSWORD' && (
            <motion.div
              key="forgot-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="w-full flex justify-center"
            >
              <ForgotPassword onSwitchView={setCurrentView} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Back Link to Landing */}
        <button
          onClick={() => setShowLanding(true)}
          className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600 font-bold transition-all cursor-pointer relative z-20 outline-none"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Exit Gate & Return Home</span>
        </button>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
