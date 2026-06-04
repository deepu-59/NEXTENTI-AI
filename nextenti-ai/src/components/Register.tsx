import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { AuthView } from '../types';
import { Mail, Lock, User, Phone, Image, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface RegisterProps {
  onSwitchView: (view: AuthView) => void;
}

export const Register: React.FC<RegisterProps> = ({ onSwitchView }) => {
  const { signUpWithEmail, error, setError } = useAuth();
  
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [localLoading, setLocalLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !email.trim() || !password) {
      setError('Full Name, Email, and Password are required fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLocalLoading(true);
    setStatusMessage('Securing cloud identity...');
    try {
      await signUpWithEmail(email, password, fullName, phoneNumber, photoURL);
    } catch (err: any) {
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
          CREATE AN ACCOUNT
        </div>
      </div>

      <div className="text-center mb-8">
        <h1 className="font-sans font-bold text-2xl text-slate-900 tracking-tight">
          Join NEXTENTI AI
        </h1>
        <p className="text-sm text-slate-500 mt-1.5">
          Step into a smarter way to navigate your career path
        </p>
      </div>

      {/* Errors Notification */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-2.5 p-3.5 bg-red-50 text-red-700 rounded-lg border border-red-100 text-xs leading-relaxed mb-6"
        >
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </motion.div>
      )}

      <form onSubmit={handleRegister} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 tracking-wide uppercase mb-1.5">
            Full Name *
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <User className="w-4 h-4" />
            </span>
            <input
              type="text"
              required
              placeholder="Alex Richardson"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-5 font-sans border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 tracking-wide uppercase mb-1.5">
            Email Address *
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Mail className="w-4 h-4" />
            </span>
            <input
              type="email"
              required
              placeholder="alex@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-5 font-sans border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 tracking-wide uppercase mb-1.5">
            Password *
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Lock className="w-4 h-4" />
            </span>
            <input
              type="password"
              required
              placeholder="Minimum 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-5 font-sans border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 tracking-wide uppercase mb-1.5">
            Phone Number <span className="text-slate-400">(Optional)</span>
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Phone className="w-4 h-4" />
            </span>
            <input
              type="tel"
              placeholder="+14155552671"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-5 font-sans border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 tracking-wide uppercase mb-1.5">
            Profile Photo URL <span className="text-slate-400">(Optional)</span>
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Image className="w-4 h-4" />
            </span>
            <input
              type="url"
              placeholder="https://example.com/avatar.jpg"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-5 font-sans border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={localLoading}
          className="w-full bg-slate-900 hover:bg-slate-850 text-white py-2.5 h-[44px] rounded-lg text-sm font-semibold flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-all cursor-pointer disabled:opacity-75"
        >
          {localLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>{statusMessage}</span>
            </div>
          ) : (
            <>
              <span>Create Account</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {/* Switch to Login link */}
      <div className="text-center mt-6">
        <p className="text-xs text-slate-500">
          Already have an account?{' '}
          <button
            onClick={() => onSwitchView('LOGIN')}
            className="text-indigo-600 hover:text-indigo-800 font-semibold focus:outline-none"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
};
