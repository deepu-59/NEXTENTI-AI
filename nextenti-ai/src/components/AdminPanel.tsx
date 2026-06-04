import React, { useState } from 'react';
import { 
  Shield, 
  Users, 
  BarChart3, 
  FileEdit, 
  Settings, 
  Plus, 
  Trash2, 
  Sparkles, 
  Check, 
  AlertCircle,
  HelpCircle,
  Database
} from 'lucide-react';
import { motion } from 'motion/react';

interface SimulatedUser {
  id: string;
  name: string;
  email: string;
  stream: string;
  recommendation: string;
  joinDate: string;
}

const INITIAL_USERS: SimulatedUser[] = [
  { id: "usr101", name: "Anish Kumar", email: "anish.k@gmail.com", stream: "MPC", recommendation: "CSE", joinDate: "2026-05-12" },
  { id: "usr102", name: "Nisha Patel", email: "nisha.p@outlook.com", stream: "MPC", recommendation: "AIDS", joinDate: "2026-05-18" },
  { id: "usr103", name: "Siddharth Rao", email: "sid.rao@gmail.com", stream: "BiPC", recommendation: "Bio-Tech", joinDate: "2026-05-20" },
  { id: "usr104", name: "Ananya Reddy", email: "ananya.r@yahoo.com", stream: "MPC", recommendation: "ECE", joinDate: "2026-05-28" },
  { id: "usr105", name: "Kabir Singh", email: "kabir.singh@gmail.com", stream: "CEC", recommendation: "FinTech IT", joinDate: "2026-06-01" }
];

export const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'kpi' | 'users' | 'content'>('kpi');
  const [users, setUsers] = useState<SimulatedUser[]>(INITIAL_USERS);
  const [newUser, setNewUser] = useState({ name: '', email: '', stream: 'MPC', recommendation: 'CSE' });
  const [successMsg, setSuccessMsg] = useState('');

  const handleAddSimulatedUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.name.trim() || !newUser.email.trim()) return;

    const userObj: SimulatedUser = {
      id: `usr${Date.now().toString().substring(10)}`,
      name: newUser.name,
      email: newUser.email,
      stream: newUser.stream,
      recommendation: newUser.recommendation,
      joinDate: new Date().toISOString().split('T')[0]
    };

    setUsers(prev => [userObj, ...prev]);
    setNewUser({ name: '', email: '', stream: 'MPC', recommendation: 'CSE' });
    setSuccessMsg('Simulated Student Account Registrations Injected.');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDeleteUser = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  return (
    <div className="bg-white border border-slate-200/80 rounded-3xl p-6 lg:p-8 shadow-xl shadow-slate-100 max-w-5xl mx-auto space-y-6">
      
      {/* Admin Title Branding Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <span className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white shadow-md">
            <Shield className="w-5.5 h-5.5 animate-pulse" />
          </span>
          <div>
            <h4 className="font-extrabold text-slate-1000 text-base leading-none">
              NEXTENTI AI Root System Control
            </h4>
            <span className="text-[10px] font-bold font-mono tracking-wider mt-1 block text-indigo-600 uppercase">
              Admin Analytics & Telemetry Console
            </span>
          </div>
        </div>

        {/* Dynamic Navigation selector buttons inside card */}
        <div className="flex gap-2 bg-slate-100 p-1.5 rounded-xl">
          <button
            onClick={() => setActiveTab('kpi')}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
              activeTab === 'kpi' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            KPI Analytics
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
              activeTab === 'users' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Student Records
          </button>
          <button
            onClick={() => setActiveTab('content')}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
              activeTab === 'content' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Branch Repository
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="p-3.5 bg-emerald-50 text-emerald-800 border border-emerald-150 rounded-xl text-xs sm:px-4 font-semibold flex items-center gap-2">
          <span>{successMsg}</span>
        </div>
      )}

      {/* KPI HUD PANEL */}
      {activeTab === 'kpi' && (
        <div className="space-y-6">
          {/* Main Counter Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="p-5 border border-slate-200/50 rounded-2xl bg-slate-50">
              <span className="text-[10px] uppercase font-mono font-bold text-slate-400">Total Registered</span>
              <h3 className="text-2xl font-black text-slate-900 mt-1">5,248</h3>
              <span className="text-[9px] text-emerald-600 font-bold block mt-1">▲ +8.2% this Autumn loop</span>
            </div>
            
            <div className="p-5 border border-slate-200/50 rounded-2xl bg-slate-50">
              <span className="text-[10px] uppercase font-mono font-bold text-slate-400">Diag Exams Completed</span>
              <h3 className="text-2xl font-black text-indigo-650 mt-1">4,402 Rate</h3>
              <span className="text-[9px] text-slate-600 font-semibold block mt-1">84.1% Completion Weight</span>
            </div>

            <div className="p-5 border border-slate-200/50 rounded-2xl bg-slate-50">
              <span className="text-[10px] uppercase font-mono font-bold text-slate-400">Gemini Assistant Queries</span>
              <h3 className="text-2xl font-black text-slate-900 mt-1">24,310</h3>
              <span className="text-[9px] text-indigo-600 font-bold block mt-1">Avg 5.5 prompts per student</span>
            </div>

            <div className="p-5 border border-slate-200/50 rounded-2xl bg-slate-50">
              <span className="text-[10px] uppercase font-mono font-bold text-slate-400">Platform Sockets Status</span>
              <h3 className="text-2xl font-black text-emerald-650 mt-1">Active</h3>
              <span className="text-[9px] text-slate-500 font-semibold block mt-1">Vite Express proxy running</span>
            </div>
          </div>

          {/* Graphical Distributions Breakdown (using clean pure Tailwind CSS rows) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="p-6 border border-slate-200/80 rounded-2xl space-y-4">
              <h5 className="font-bold text-slate-900 text-xs uppercase font-mono tracking-wider">Recommended Branch Distributions</h5>
              
              <div className="space-y-3">
                {[
                  { name: "Computer Science (CSE)", pct: 41, color: "bg-indigo-600" },
                  { name: "Artificial Intelligence (AI/DS)", pct: 28, color: "bg-amber-500" },
                  { name: "Electronics & Communications (ECE)", pct: 15, color: "bg-violet-500" },
                  { name: "Mechanical & Civil Engineers", pct: 16, color: "bg-slate-400" }
                ].map((item, i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-700 font-semibold">{item.name}</span>
                      <span className="font-mono text-slate-500 font-bold">{item.pct}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.pct}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 border border-slate-200/80 rounded-2xl space-y-3 bg-slate-900 text-white relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-1.5">
                <span className="text-indigo-400 font-mono text-[9px] tracking-widest font-bold uppercase block">SECURE TELEMETRY</span>
                <h5 className="font-bold text-white text-sm">System Database Sockets</h5>
                <p className="text-slate-400 text-xs leading-relaxed font-sans font-medium">
                  Firestore Collections (users, configurations, diagnostic_questions, roadmap_records) are completely synchronized under official security guidelines. Use standard Firestore rules to safeguard data.
                </p>
              </div>

              <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between text-xs font-mono">
                <span className="text-slate-300">Firebase Region:</span>
                <span className="text-indigo-300 font-bold uppercase">Multi-Region (Asia)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MANAGE SIMULATED USERS PANEL */}
      {activeTab === 'users' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add user form */}
          <div className="lg:col-span-1 p-5 border border-slate-200 rounded-2xl bg-slate-50/50 self-start space-y-4">
            <h5 className="font-bold text-slate-900 text-xs uppercase font-mono tracking-wider flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-slate-500" />
              Inject Simulated Student
            </h5>

            <form onSubmit={handleAddSimulatedUser} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Student Name</label>
                <input
                  type="text"
                  required
                  placeholder="Aniket Rao"
                  value={newUser.name}
                  onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-250 bg-white rounded-lg text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Email Coordinates</label>
                <input
                  type="email"
                  required
                  placeholder="aniket@nextenti.in"
                  value={newUser.email}
                  onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-250 bg-white rounded-lg text-xs focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Stream</label>
                  <select
                    value={newUser.stream}
                    onChange={(e) => setNewUser(prev => ({ ...prev, stream: e.target.value }))}
                    className="w-full px-2 py-2 border border-slate-250 bg-white rounded-lg text-xs focus:outline-none font-bold"
                  >
                    <option value="MPC">MPC</option>
                    <option value="BiPC">BiPC</option>
                    <option value="CEC">CEC</option>
                    <option value="HEC">HEC</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Rec Path</label>
                  <select
                    value={newUser.recommendation}
                    onChange={(e) => setNewUser(prev => ({ ...prev, recommendation: e.target.value }))}
                    className="w-full px-2 py-2 border border-slate-250 bg-white rounded-lg text-xs focus:outline-none font-bold animate-none"
                  >
                    <option value="CSE">CSE</option>
                    <option value="AIDS">AIDS</option>
                    <option value="ECE">ECE</option>
                    <option value="EEE">EEE</option>
                    <option value="ME">ME</option>
                    <option value="Civil">Civil</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-755 text-white font-bold text-[11px] rounded-xl cursor-pointer shadow-sm transition-all text-center uppercase tracking-wider"
              >
                Incorporate Record
              </button>
            </form>
          </div>

          {/* User records list table */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="font-bold text-slate-900 text-xs uppercase font-mono tracking-wider">Active Simulated Student Listings</h5>

            <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs text-slate-600 font-semibold font-sans">
                  <thead className="bg-slate-50 border-b border-slate-100 text-[10px] text-slate-400 font-bold uppercase font-mono">
                    <tr>
                      <th className="p-4">Student ID / Name</th>
                      <th className="p-4">Stream</th>
                      <th className="p-4">AI Rec Branch</th>
                      <th className="p-4">Registration</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {users.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50/50">
                        <td className="p-4">
                          <span className="block font-bold text-slate-900">{u.name}</span>
                          <span className="block text-[10px] text-slate-400 mt-0.5">{u.email}</span>
                        </td>
                        <td className="p-4 font-bold text-slate-700">{u.stream}</td>
                        <td className="p-4">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 border border-indigo-100 text-indigo-700 font-mono">
                            {u.recommendation}
                          </span>
                        </td>
                        <td className="p-4 font-mono font-medium text-slate-400 text-[10px]">{u.joinDate}</td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => handleDeleteUser(u.id)}
                            className="p-1.5 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded-lg cursor-pointer transition-all inline-flex"
                            title="Delete simulated account"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MANAGE INFORMATIONAL CONTENT */}
      {activeTab === 'content' && (
        <div className="space-y-6">
          <div className="p-4 bg-indigo-50/30 border border-indigo-100 rounded-2xl flex items-start gap-3">
            <Database className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h5 className="font-sans font-bold text-indigo-950 text-xs uppercase tracking-wider font-mono">Branch Wiki Configuration Lock</h5>
              <p className="text-slate-655 text-xs leading-relaxed font-sans font-medium">
                Syllabus course modules, pros and cons ratios, and salary parameters are locked in this environment inside `src/components/CareerExplorer.tsx` to prevent accidental loss. Live databases can serve these dynamically in subsequent production stages.
              </p>
            </div>
          </div>

          <div className="p-5 border border-slate-200 rounded-2xl bg-slate-50 space-y-4">
            <h5 className="font-bold text-slate-900 text-xs uppercase font-mono tracking-wider">Simulated Repository Editor Actions</h5>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => {
                  setSuccessMsg("Simulated Branches Syllabus Cache Refreshed.");
                  setTimeout(() => setSuccessMsg(""), 3500);
                }}
                className="p-4 bg-white border border-slate-200 hover:border-indigo-400 text-left rounded-xl transition-all cursor-pointer space-y-1.5 group select-none"
              >
                <div className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-slate-900">Synchronize Branches Syllabus Database</span>
                  <span className="px-2 py-0.5 bg-indigo-50 border border-indigo-100 text-indigo-600 text-[9px] font-mono tracking-wider font-bold rounded uppercase">Action</span>
                </div>
                <p className="text-slate-500 text-[11px] leading-relaxed font-semibold">
                  Validates course codes, topics matrices and triggers active JSON deployments over CDN nets.
                </p>
              </button>

              <button
                onClick={() => {
                  setSuccessMsg("Cognitive Diagnostic Quiz Schema Locked.");
                  setTimeout(() => setSuccessMsg(""), 3500);
                }}
                className="p-4 bg-white border border-slate-200 hover:border-indigo-400 text-left rounded-xl transition-all cursor-pointer space-y-1.5 group select-none"
              >
                <div className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-slate-900">Lock Diagnostic Questions Weights Schema</span>
                  <span className="px-2 py-0.5 bg-indigo-50 border border-indigo-100 text-indigo-600 text-[9px] font-mono tracking-wider font-bold rounded uppercase font-sans">Lock</span>
                </div>
                <p className="text-slate-500 text-[11px] leading-relaxed font-semibold">
                  Secures normalized scoring algorithms used during evaluation calculations across the portal.
                </p>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
