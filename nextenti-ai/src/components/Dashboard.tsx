import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  LogOut, 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Compass, 
  Award, 
  BookOpen, 
  Edit3, 
  Save, 
  ShieldCheck, 
  Sparkles, 
  X,
  MessageSquare,
  Activity,
  Milestone,
  Shield,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Subcomponents import
import { CareerExplorer } from './CareerExplorer';
import { Assessment } from './Assessment';
import { RealitySimulator } from './RealitySimulator';
import { Roadmap } from './Roadmap';
import { Mentor } from './Mentor';
import { AdminPanel } from './AdminPanel';

type CockpitTab = 'explorer' | 'assessment' | 'simulator' | 'mentor' | 'roadmap' | 'admin' | 'settings';

export const Dashboard: React.FC = () => {
  const { user, profile, logout, updateUserProfile, error, setError } = useAuth();
  
  const [activeTab, setActiveTab] = useState<CockpitTab>('explorer');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Profile forms
  const [editName, setEditName] = useState(profile?.fullName || '');
  const [editPhone, setEditPhone] = useState(profile?.phoneNumber || '');
  const [editPhoto, setEditPhoto] = useState(profile?.photoURL || '');
  
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaveSuccess(false);

    if (!editName.trim()) {
      setError('Full Name is required.');
      return;
    }

    setSaveLoading(true);
    try {
      await updateUserProfile(editName, editPhone, editPhoto);
      setSaveSuccess(true);
      setIsEditingProfile(false);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err: any) {
      console.error('[NEXTENTI Profile] Update Error:', err);
    } finally {
      setSaveLoading(false);
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  const formatRegDate = (isoString?: string) => {
    if (!isoString) return 'Recent Graduate';
    try {
      return new Date(isoString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (e) {
      return 'Recent Member';
    }
  };

  const menuItems = [
    { key: 'explorer' as CockpitTab, label: 'Career Explorer', icon: Compass, color: 'text-indigo-600', bg: 'bg-indigo-50/60' },
    { key: 'assessment' as CockpitTab, label: 'Cognitive Test', icon: Award, color: 'text-violet-600', bg: 'bg-violet-50/60' },
    { key: 'simulator' as CockpitTab, label: 'Reality Simulator', icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-50/60' },
    { key: 'mentor' as CockpitTab, label: 'AI Mentor Chat', icon: MessageSquare, color: 'text-amber-600', bg: 'bg-amber-50/60' },
    { key: 'roadmap' as CockpitTab, label: 'Personal Roadmap', icon: Milestone, color: 'text-cyan-600', bg: 'bg-cyan-50/60' },
    { key: 'admin' as CockpitTab, label: 'Admin Terminal', icon: Shield, color: 'text-slate-800', bg: 'bg-slate-100' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      
      {/* Top sticky brand header */}
      <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-200/60 z-30 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold tracking-wider text-xl shadow-md cursor-default select-none">
              N
            </div>
            <div>
              <span className="font-sans font-extrabold text-lg text-slate-900 tracking-tight block">
                NEXTENTI AI
              </span>
              <span className="text-[10px] font-semibold text-indigo-600 uppercase tracking-widest block font-mono -mt-1">
                Cognitive Career Engine
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Quick Profile display */}
            <div 
              onClick={() => {
                setEditName(profile?.fullName || '');
                setEditPhone(profile?.phoneNumber || '');
                setEditPhoto(profile?.photoURL || '');
                setIsEditingProfile(true);
              }}
              className="flex items-center gap-2.5 bg-slate-50 border border-slate-200/50 hover:bg-slate-100 px-3.5 py-1.5 rounded-xl cursor-pointer transition-all select-none"
            >
              {profile?.photoURL ? (
                <img
                  src={profile.photoURL}
                  alt={profile.fullName}
                  referrerPolicy="no-referrer"
                  className="w-7 h-7 rounded-full border border-slate-200 object-cover"
                />
              ) : (
                <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-[10px] font-bold font-mono">
                  {getInitials(profile?.fullName || 'User')}
                </div>
              )}
              <span className="hidden sm:inline text-xs font-bold text-slate-700">
                {profile?.fullName || 'Student'}
              </span>
            </div>

            {/* Logout button */}
            <button
              onClick={logout}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all font-bold text-xs text-slate-500 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Portal Exit</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8 relative">
        
        {/* Left Side Navigation Rail */}
        <div className="lg:col-span-1 space-y-6">
          {/* Active stats short HUD */}
          <div className="p-5 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-2xl shadow-lg border border-slate-800 relative overflow-hidden">
            <div className="absolute right-[-10%] bottom-[-10%] w-[120px] h-[120px] rounded-full bg-indigo-500/10 blur-xl pointer-events-none"></div>
            
            <div className="space-y-3.5 relative z-10">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-white/10 rounded border border-white/5 text-[9px] uppercase tracking-widest font-bold">
                Student Cockpit
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-indigo-200 truncate">{profile?.fullName}</h4>
                <p className="text-[10px] text-slate-400 mt-1 font-semibold leading-relaxed">
                  Stream: {profile?.stream || 'MPC'} | Age: {profile?.age || 18}
                </p>
              </div>

              {profile?.recommendedPath && (
                <div className="pt-2 border-t border-white/10">
                  <span className="text-[9px] text-slate-400 uppercase tracking-widest font-mono font-bold block">Assessed Suitability:</span>
                  <span className="block text-xs font-bold text-white mt-1">★ {profile.recommendedPath}</span>
                </div>
              )}
            </div>
          </div>

          {/* Navigation Items */}
          <div className="space-y-1 bg-white border border-slate-200/70 p-2.5 rounded-2xl shadow-sm">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = activeTab === item.key;
              
              return (
                <button
                  key={item.key}
                  onClick={() => {
                    setError(null);
                    setActiveTab(item.key);
                  }}
                  className={`w-full text-left px-3.5 py-3 rounded-xl flex items-center gap-3 transition-all cursor-pointer ${
                    isActive 
                      ? 'bg-slate-900 border border-slate-900 text-white font-bold shadow-md shadow-slate-100' 
                      : 'hover:bg-slate-50 border border-transparent text-slate-600 font-medium'
                  }`}
                >
                  <span className={`p-1.5 rounded-lg shrink-0 ${
                    isActive ? 'bg-indigo-600 text-white' : item.bg + ' ' + item.color
                  }`}>
                    <IconComponent className="w-4 h-4" />
                  </span>
                  <span className="text-xs sm:text-sm font-sans">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Active Workspace Panel */}
        <div className="lg:col-span-3">
          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-700 font-sans font-medium text-xs rounded-xl border border-red-100 shadow-sm flex items-center gap-2">
              <AlertCircle className="w-4.5 h-4.5 text-red-500 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {saveSuccess && (
            <div className="mb-6 p-4 bg-emerald-50 text-emerald-800 font-semibold text-xs rounded-xl border border-emerald-100 shadow-sm flex items-center gap-2">
              <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
              <span>Student parameters committed to database gateway successfully.</span>
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              {activeTab === 'explorer' && (
                <CareerExplorer initialBranch={profile?.recommendedPath} />
              )}

              {activeTab === 'assessment' && (
                <Assessment onComplete={() => setActiveTab('roadmap')} />
              )}

              {activeTab === 'simulator' && (
                <RealitySimulator />
              )}

              {activeTab === 'mentor' && (
                <Mentor />
              )}

              {activeTab === 'roadmap' && (
                <Roadmap />
              )}

              {activeTab === 'admin' && (
                <AdminPanel />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Dynamic Slide-over Side Modal or dialog container for Profile configuration */}
      <AnimatePresence>
        {isEditingProfile && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex justify-end">
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="bg-white w-full max-w-md h-full shadow-2xl p-8 flex flex-col justify-between overflow-y-auto"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="p-2 bg-indigo-50 border border-indigo-150 text-indigo-600 rounded-xl">
                      <Settings className="w-5 h-5 animate-spin" style={{ animationDuration: '4s' }} />
                    </span>
                    <h4 className="font-extrabold text-slate-1000 text-base leading-none">Portal Configuration</h4>
                  </div>
                  <button 
                    onClick={() => setIsEditingProfile(false)}
                    className="p-1.5 border border-slate-200 hover:bg-slate-50 text-slate-550 rounded-xl cursor-pointer transition-all"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={handleUpdateProfile} className="space-y-5">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Student Username</label>
                    <input
                      type="text"
                      required
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white text-slate-900 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Mobile Contact</label>
                    <input
                      type="tel"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white text-slate-900 font-semibold"
                      placeholder="+919999999999"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">Photo Avatar URL</label>
                    <input
                      type="url"
                      value={editPhoto}
                      onChange={(e) => setEditPhoto(e.target.value)}
                      className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white text-slate-900 font-semibold"
                      placeholder="https://images.unsplash.com/photo-..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={saveLoading}
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-bold text-xs rounded-xl shadow-md transition-all flex justify-center items-center gap-1.5 disabled:opacity-75 cursor-pointer"
                  >
                    {saveLoading ? (
                      <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    <span>Authorize & Update Coordinates</span>
                  </button>
                </form>
              </div>

              {/* Footer Account Logs */}
              <div className="pt-6 border-t border-slate-100 text-xs text-slate-450 font-medium space-y-3 bg-slate-50 -mx-8 -mb-8 p-6">
                <div className="flex justify-between">
                  <span>Registered Email:</span>
                  <span className="font-semibold text-slate-800">{profile?.email || user?.email}</span>
                </div>
                <div className="flex justify-between">
                  <span>Member Since:</span>
                  <span className="font-semibold text-slate-800">{formatRegDate(profile?.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Authentication Token:</span>
                  <span className="font-mono text-[10px] text-indigo-600 font-bold uppercase">JWT SECURE</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
