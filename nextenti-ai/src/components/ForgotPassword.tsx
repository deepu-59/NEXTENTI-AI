import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { AuthView } from '../types';
import { Mail, ArrowLeft, ArrowRight, Sparkles, CheckCircle, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface ForgotPasswordProps {
  onSwitchView: (view: AuthView) => void;
}

export const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onSwitchView }) => {
  const { resetPassword, error, setError } = useAuth();
  const [email, setEmail] = useState('');
  const [localLoading, setLocalLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim()) {
      setError('Please provide a valid email address.');
      return;
    }

    setLocalLoading(true);
    try {
      await resetPassword(email);
      setEmailSent(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLocalLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-100 p-8 relative overflow-hidden">
      
      {/* Accent Badge */}
      <div className="flex justify-center mb-6">
        <div className="flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full tracking-wide">
          <Sparkles className="w-3.5 h-3.5" />
          RESET SECURITY CREDENTIALS
        </div>
      </div>

      <div className="text-center mb-8">
        <h1 className="font-sans font-bold text-2xl text-slate-900 tracking-tight">
          Forgot Password?
        </h1>
        <p className="text-sm text-slate-500 mt-1.5">
          Enter your registered email and we&apos;ll send you a recovery link
        </p>
      </div>

      {/* Success Notification */}
      {emailSent ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6 text-center"
        >
          <div className="flex flex-col items-center justify-center p-6 bg-emerald-50 rounded-xl border border-emerald-100/60 text-emerald-800">
            <CheckCircle className="w-12 h-12 text-emerald-600 mb-3" />
            <h3 className="font-sans font-bold text-base text-slate-900">Recovery Link Dispatched</h3>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed max-w-xs">
              Check your inbox for <b>{email}</b>. We have transmitted secure instructions to reset your password.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSwitchView('LOGIN')}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Login</span>
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Errors Notification */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2.5 p-3.5 bg-red-50 text-red-700 rounded-lg border border-red-100 text-xs leading-relaxed mb-1"
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 tracking-wide uppercase mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                required
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-5 font-sans border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => onSwitchView('LOGIN')}
              className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-800 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              type="submit"
              disabled={localLoading}
              className="w-2/3 bg-slate-900 hover:bg-slate-850 text-white py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-all cursor-pointer disabled:opacity-75"
            >
              {localLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Send Recovery Email</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
