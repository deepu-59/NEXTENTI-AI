import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { AuthView } from '../types';
import { Mail, Lock, Phone, Key, HelpCircle, ArrowRight, Sparkles, AlertCircle, PhoneCall, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ConfirmationResult } from 'firebase/auth';

interface LoginProps {
  onSwitchView: (view: AuthView) => void;
}

export const Login: React.FC<LoginProps> = ({ onSwitchView }) => {
  const { signInWithGoogle, signInWithEmail, sendOtp, verifyOtp, error, setError } = useAuth();
  
  const [authMethod, setAuthMethod] = useState<'email' | 'phone'>('email');
  
  // Email fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Phone fields
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [fullNameForPhone, setFullNameForPhone] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  
  const [localLoading, setLocalLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Handle Google Login
  const handleGoogleSignIn = async () => {
    setLocalLoading(true);
    setStatusMessage('Authenticating secure Google claims...');
    try {
      await signInWithGoogle();
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Google Auth failed');
    } finally {
      setLocalLoading(false);
    }
  };

  // Handle Email Sign In
  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide correct Email and Password details.');
      return;
    }
    setLocalLoading(true);
    setStatusMessage('Verifying credentials...');
    try {
      await signInWithEmail(email, password);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLocalLoading(false);
    }
  };

  // Handle Send OTP SMS
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber) {
      setError('Enter a valid mobile phone number in international format (e.g. +11234567890).');
      return;
    }
    
    setLocalLoading(true);
    setStatusMessage('Launching background reCAPTCHA agent...');
    try {
      // Pass the invisible recaptcha trigger button container
      const result = await sendOtp(phoneNumber, 'recaptcha-verifier-button');
      setConfirmationResult(result);
      setOtpSent(true);
      setError(null);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLocalLoading(false);
    }
  };

  // Handle Verify SMS Code
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpCode || !confirmationResult) {
      setError('SMS validation code is missing.');
      return;
    }
    if (!fullNameForPhone.trim()) {
      setError('Please provide your Full Name to complete mobile registration.');
      return;
    }

    setLocalLoading(true);
    setStatusMessage('Verifying OTP credentials...');
    try {
      await verifyOtp(confirmationResult, otpCode, fullNameForPhone, phoneNumber);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLocalLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-100 p-8 relative overflow-hidden">
      
      {/* Invisible anchor for reCAPTCHA widget validation */}
      <div id="recaptcha-verifier-button" className="hidden"></div>

      {/* Modern Accent Badge */}
      <div className="flex justify-center mb-6">
        <div className="flex items-center gap-1.5 px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full tracking-wide">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          NEXTENTI CAREER PLATFORM
        </div>
      </div>

      <div className="text-center mb-8">
        <h1 className="font-sans font-bold text-2xl text-slate-900 tracking-tight">
          Welcome to NEXTENTI AI
        </h1>
        <p className="text-sm text-slate-500 mt-1.5">
          Access your personalized AI career guidance panel
        </p>
      </div>

      {/* Sign-In Method Selector Tabs */}
      <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-lg mb-6 border border-slate-200/40">
        <button
          onClick={() => {
            setAuthMethod('email');
            setError(null);
          }}
          className={`py-2 text-xs font-medium rounded-md transition-all ${
            authMethod === 'email'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Email & Password
        </button>
        <button
          onClick={() => {
            setAuthMethod('phone');
            setError(null);
          }}
          className={`py-2 text-xs font-medium rounded-md transition-all ${
            authMethod === 'phone'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Phone OTP Verification
        </button>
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

      {/* Auth Interface Forms */}
      <AnimatePresence mode="wait">
        {authMethod === 'email' ? (
          <motion.form
            key="email-form"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            onSubmit={handleEmailSignIn}
            className="space-y-4"
          >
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

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-semibold text-slate-700 tracking-wide uppercase">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => onSwitchView('FORGOT_PASSWORD')}
                  className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800 font-medium tracking-tight"
                >
                  <HelpCircle className="w-3 h-3" />
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-5 font-sans border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={localLoading}
              className="w-full bg-slate-900 hover:bg-slate-850 text-white py-2.5 h-[44px] rounded-lg text-sm font-semibold flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-all cursor-pointer disabled:opacity-75 disabled:pointer-events-none"
            >
              {localLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>{statusMessage}</span>
                </div>
              ) : (
                <>
                  <span>Sign In with Email</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.form
            key="phone-form"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            onSubmit={otpSent ? handleVerifyOtp : handleSendOtp}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700 tracking-wide uppercase mb-1.5">
                Phone Number
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <Phone className="w-4 h-4" />
                </span>
                <input
                  type="tel"
                  required
                  placeholder="+14155552671"
                  disabled={otpSent}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-5 font-sans border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium disabled:opacity-60"
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-1 select-none">
                Include country prefix (e.g. +1 for United States, +91 for India)
              </p>
            </div>

            {otpSent && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4 border-t border-slate-100 pt-4"
              >
                <div className="flex items-center gap-1 text-emerald-700 text-xs font-semibold bg-emerald-50 border border-emerald-100 px-3 py-2 rounded-lg mb-2">
                  <CheckCircle className="w-4 h-4" />
                  SMS OTP verification dispatch triggered.
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 tracking-wide uppercase mb-1.5">
                    Your Full Name
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                      <Sparkles className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={fullNameForPhone}
                      onChange={(e) => setFullNameForPhone(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-5 font-sans border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 tracking-wide uppercase mb-1.5">
                    6-Digit Verification Code
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                      <Key className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      placeholder="123456"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                      className="w-full tracking-[0.4em] pl-9 pr-3 py-2.5 text-sm bg-slate-5 font-sans border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 font-bold focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            <button
              type="submit"
              disabled={localLoading}
              className="w-full bg-slate-900 hover:bg-slate-850 text-white py-2.5 h-[44px] rounded-lg text-sm font-semibold flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-all cursor-pointer disabled:opacity-75 disabled:pointer-events-none"
            >
              {localLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>{statusMessage}</span>
                </div>
              ) : otpSent ? (
                <>
                  <span>Verify and Sign Up</span>
                  <CheckCircle className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Send SMS Verification</span>
                  <PhoneCall className="w-4 h-4" />
                </>
              )}
            </button>

            {otpSent && (
              <button
                type="button"
                onClick={() => {
                  setOtpSent(false);
                  setConfirmationResult(null);
                  setError(null);
                }}
                className="w-full text-center text-xs text-indigo-600 hover:text-indigo-800 font-semibold"
              >
                Change Phone Number
              </button>
            )}
          </motion.form>
        )}
      </AnimatePresence>

      {/* Styled Google Sign-In Divider */}
      <div className="relative flex py-5 items-center">
        <div className="flex-grow border-t border-slate-200"></div>
        <span className="flex-shrink mx-4 text-slate-400 text-xs font-medium uppercase tracking-widest">or</span>
        <div className="flex-grow border-t border-slate-200"></div>
      </div>

      {/* Google Single-Click Auth Button */}
      <button
        type="button"
        disabled={localLoading}
        onClick={handleGoogleSignIn}
        className="w-full h-[44px] flex items-center justify-center gap-3 px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg text-slate-700 text-sm font-semibold shadow-sm active:grid-cols-1 hover:border-slate-300 transition-all cursor-pointer disabled:opacity-60"
      >
        <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
          <path
            fill="#ea4335"
            d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582l3.51-3.51C17.745 1.055 14.99 0 12 0 7.354 0 3.307 2.67 1.342 6.577l3.924 3.188z"
          />
          <path
            fill="#4285f4"
            d="M23.181 12.218c0-.736-.066-1.442-.181-2.122l-11-.005V14.18h6.29c-.27 1.44-.1.355-.8 2.65l3.8 2.94s4.891-4.527 4.891-10.552z"
          />
          <path
            fill="#fbbc05"
            d="M1.342 12c0-.825.143-1.616.4-2.352L1.815 6.46 5.266 9.765C4.342 10.455 3.9 11.233 3.9 12c0 .762.44 1.545 1.366 2.235l-3.924 3.183A7.091 7.091 0 0 1 1.342 12z"
          />
          <path
            fill="#34a853"
            d="M12 24c3.24 0 5.955-1.077 7.942-2.922l-3.8-2.94a4.195 4.195 0 0 1-4.142 1.453l-3.93 3.167C3.307 21.33 7.354 24 12 24z"
          />
        </svg>
        <span>Continue with Google</span>
      </button>

      {/* Switch to Register link */}
      <div className="text-center mt-6">
        <p className="text-xs text-slate-500">
          Already have an account?{' '}
          <button
            onClick={() => onSwitchView('REGISTER')}
            className="text-indigo-600 hover:text-indigo-800 font-semibold focus:outline-none"
          >
            Create account
          </button>
        </p>
      </div>
    </div>
  );
};
