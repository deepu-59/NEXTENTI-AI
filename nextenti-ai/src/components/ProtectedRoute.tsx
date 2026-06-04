import React from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, fallback }) => {
  const { user, profile, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 text-slate-900">
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center justify-center w-16 h-16 rounded-full bg-indigo-50 border border-indigo-100 shadow-sm mb-4"
        >
          <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
        </motion.div>
        
        <p className="font-sans font-medium text-slate-600 tracking-wide select-none animate-pulse">
          Securing session with NEXTENTI AI...
        </p>
      </div>
    );
  }

  // Gate check: If user and profile exist, render dashboard; else render the login/registration forms (fallback)
  if (user && profile) {
    return (
      <div className="relative">
        {/* Subtle persistent secure shield indicator */}
        <div className="absolute top-4 right-4 z-50 flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-mono font-medium rounded-full border border-emerald-100 shadow-sm pointer-events-none">
          <ShieldCheck className="w-3.5 h-3.5" />
          SECURE
        </div>
        {children}
      </div>
    );
  }

  return <>{fallback}</>;
};
