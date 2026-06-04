import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  CheckCircle, 
  Circle, 
  MapPin, 
  Award, 
  Terminal, 
  Briefcase, 
  Trophy, 
  Compass, 
  Save,
  Rocket
} from 'lucide-react';
import { motion } from 'motion/react';

interface MilestoneGoal {
  id: string;
  phase: string;
  title: string;
  description: string;
  type: 'skill' | 'certification' | 'project' | 'internship' | 'placement';
}

const DEFAULT_MILESTONES: Record<string, MilestoneGoal[]> = {
  "CSE": [
    { id: "cse_s1", phase: "Phase 1: Foundation (Year 1)", title: "Master Python & Git", description: "Learn memory allocation structures, sorting algorithms, and commit your scripts to GitHub repositories.", type: "skill" },
    { id: "cse_s2", phase: "Phase 1: Foundation (Year 1)", title: "Intro to Web Engineering Certification", description: "Complete responsive web design concepts via FCC or Udemy.", type: "certification" },
    { id: "cse_s3", phase: "Phase 2: Core Depth (Year 2)", title: "Construct a local CLI Database Engine", description: "Write a terminal tool that parses SQL-like CSV string inputs.", type: "project" },
    { id: "cse_s4", phase: "Phase 3: Industry Spec (Year 3)", title: "2-Month Software Summer Internship", description: "Apply to medium-scale tech companies as a junior backend development intern.", type: "internship" },
    { id: "cse_s5", phase: "Phase 4: Launchpad (Year 4)", title: "SDE Coding Interview Prep & Resume Lock", description: "Solve 200+ loop and structural array problems on LeetCode/GeeksforGeeks.", type: "placement" },
  ],
  "AIDS": [
    { id: "aids_s1", phase: "Phase 1: Foundation (Year 1)", title: "Advanced Linear Algebra & Numpy", description: "Master matrix multiplication formulas, probability fields, and python list compressions.", type: "skill" },
    { id: "aids_s2", phase: "Phase 1: Foundation (Year 1)", title: "DeepLearning.AI Machine Learning Certification", description: "Complete Andrew Ng's supervised and unsupervised models series.", type: "certification" },
    { id: "aids_s3", phase: "Phase 2: Core Depth (Year 2)", title: "Train custom Image Classification model", description: "Build a convolutional neural net classifier in PyTorch to identify medical scan anomalies.", type: "project" },
    { id: "aids_s4", phase: "Phase 3: Industry Spec (Year 3)", title: "Data Analyst / Junior ML Intern", description: "Join a business-intelligence hub translating messy pipeline data.", type: "internship" },
    { id: "aids_s5", phase: "Phase 4: Launchpad (Year 4)", title: "Advanced Model Fine-Tuning Portfolio", description: "Fine-tune low-latency LLMs on custom dataset files for edge hardware devices.", type: "placement" },
  ],
  "ECE": [
    { id: "ece_s1", phase: "Phase 1: Foundation (Year 1)", title: "Master Assembly & Embedded C", description: "Learn memory tracing, operational registers, and write basic loops directly for microchips.", type: "skill" },
    { id: "ece_s2", phase: "Phase 1: Foundation (Year 1)", title: "Basic PCB CAD Drafting Certification", description: "Obtain Altium/Autodesk Eagle circuit design validation badges.", type: "certification" },
    { id: "ece_s3", phase: "Phase 2: Core Depth (Year 2)", title: "Assemble custom Arduino Smart IoT Kit", description: "Wire sensory temperature chips operating under custom alarm codes over WiFi.", type: "project" },
    { id: "ece_s4", phase: "Phase 3: Industry Spec (Year 3)", title: "Embedded Firmware Lab Internship", description: "Apply to IoT startups to calibrate device sensor loops.", type: "internship" },
    { id: "ece_s5", phase: "Phase 4: Launchpad (Year 4)", title: "VLSI Validation & Verilog Testbench simulations", description: "Simulate and stress-test digital gate logics inside FPGA units.", type: "placement" },
  ]
};

// Fallback general milestones for mechanical/civil/eee
const GENERAL_MILESTONES: MilestoneGoal[] = [
  { id: "gen_s1", phase: "Phase 1: Foundation (Year 1)", title: "Academic Mathematics & CAD Essentials", description: "Master 3D spatial transforms, geometric blueprints, and basic computer graphics softwares.", type: "skill" },
  { id: "gen_s2", phase: "Phase 1: Foundation (Year 1)", title: "CAD Modeling Certification", description: "Obtain SolidWorks structural Associate CSWA or AutoCAD Civil 3D certification.", type: "certification" },
  { id: "gen_s3", phase: "Phase 2: Core Depth (Year 2)", title: "Structural Stress Finite Element Model", description: "Build and stress-test mechanical components or architectural bridges inside solvers.", type: "project" },
  { id: "gen_s4", phase: "Phase 3: Industry Spec (Year 3)", title: "On-Site Assistant Engineering Internship", description: "Join structural projects or heavy workshops as a field trainee.", type: "internship" },
  { id: "gen_s5", phase: "Phase 4: Launchpad (Year 4)", title: "Core Placement Interview Preparations", description: "Review public sector exam courses or core industrial specifications.", type: "placement" }
];

export const Roadmap: React.FC = () => {
  const { profile, updateFullProfile } = useAuth();
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const recommendedPath = profile?.recommendedPath || 'CSE';
  const rawMilestones = DEFAULT_MILESTONES[recommendedPath] || GENERAL_MILESTONES;

  // Local state for checking goals, initialized with profile's roadmapProgress if exists
  const [progressMap, setProgressMap] = useState<Record<string, boolean>>(() => {
    const defaultMap: Record<string, boolean> = {};
    rawMilestones.forEach(m => {
      // Map check to what is already stored in Firestore, default to false
      defaultMap[m.id] = profile?.roadmapProgress?.[m.id] || false;
    });
    return defaultMap;
  });

  const handleToggleGoal = (id: string) => {
    setProgressMap(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleSaveProgress = async () => {
    setSaving(true);
    setSuccess(false);
    try {
      // Merge with existing firebase map
      const mergedProgress = {
        ...(profile?.roadmapProgress || {}),
        ...progressMap
      };

      await updateFullProfile({
        roadmapProgress: mergedProgress
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('[NEXTENTI Roadmap] Save Error:', err);
    } finally {
      setSaving(false);
    }
  };

  const completedCount = Object.values(progressMap).filter(Boolean).length;
  const pct = Math.round((completedCount / rawMilestones.length) * 100);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'skill': return <Terminal className="w-4 h-4" />;
      case 'certification': return <Award className="w-4 h-4" />;
      case 'project': return <Rocket className="w-4 h-4" />;
      case 'internship': return <Briefcase className="w-4 h-4" />;
      default: return <Trophy className="w-4 h-4" />;
    }
  };

  const branchNames: Record<string, string> = {
    "CSE": "Computer Science Engineering",
    "AIDS": "AI & Data Science",
    "ECE": "Electronics & Communication Engineering",
    "EEE": "Electrical & Electronics Engineering",
    "ME": "Mechanical Engineering",
    "Civil": "Civil Engineering",
    "IT": "Information Technology"
  };

  return (
    <div className="bg-white border border-slate-200/80 rounded-3xl p-8 shadow-xl shadow-slate-100 max-w-4xl mx-auto space-y-6">
      
      {/* Top Heading Indicators */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <span className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-150 text-indigo-600">
            <Compass className="w-5.5 h-5.5 animate-spin" style={{ animationDuration: '6s' }} />
          </span>
          <div>
            <h4 className="font-extrabold text-slate-1000 text-lg leading-none">
              My Personalized B.Tech Milestones Roadmap
            </h4>
            <span className="text-[10px] font-bold font-mono tracking-wider mt-1.5 block text-indigo-600 uppercase">
              TAILORED BRANCH PATH: {branchNames[recommendedPath] || recommendedPath} ({recommendedPath})
            </span>
          </div>
        </div>

        <button
          disabled={saving}
          onClick={handleSaveProgress}
          className="px-4 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center gap-1.5 disabled:opacity-75"
        >
          {saving ? (
            <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <Save className="w-3.5 h-3.5" />
          )}
          <span>{success ? 'Saved! ✓' : 'Save Milestones'}</span>
        </button>
      </div>

      {/* Progress horizontal status bar */}
      <div className="p-4 bg-slate-50 border border-slate-200/40 rounded-xl space-y-2">
        <div className="flex justify-between items-center text-xs font-bold text-slate-700">
          <span>Overall Engineering Readiness Score</span>
          <span className="font-mono text-indigo-600 font-extrabold">{pct}% Complete</span>
        </div>
        <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-600 rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          ></div>
        </div>
      </div>

      {/* Steps List Timeline */}
      <div className="space-y-6 pt-4 relative">
        <div className="absolute top-[2.5rem] bottom-8 left-[1.15rem] w-0.5 bg-slate-200/80 z-0"></div>

        {rawMilestones.map((m, idx) => {
          const isDone = progressMap[m.id] || false;
          return (
            <div key={m.id} className="flex gap-4 relative z-10">
              {/* Check toggler bullet */}
              <button
                onClick={() => handleToggleGoal(m.id)}
                className="focus:outline-none cursor-pointer mt-1"
              >
                {isDone ? (
                  <CheckCircle className="w-6 h-6 text-indigo-600 fill-indigo-50" />
                ) : (
                  <Circle className="w-6 h-6 text-slate-300 bg-white rounded-full hover:border-slate-400" />
                )}
              </button>

              {/* Box detail */}
              <div 
                onClick={() => handleToggleGoal(m.id)}
                className={`flex-1 p-5 border rounded-2xl transition-all cursor-pointer ${
                  isDone 
                    ? 'bg-slate-50/20 border-indigo-150/50' 
                    : 'bg-white border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-2">
                  <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest">{m.phase}</span>
                  <div className="flex items-center gap-1.5 px-2 py-0.5 bg-slate-100 border border-slate-200 text-slate-500 uppercase font-mono text-[9px] rounded font-bold">
                    {getTypeIcon(m.type)}
                    <span>{m.type}</span>
                  </div>
                </div>

                <h5 className={`font-bold font-sans text-sm sm:text-base tracking-tight ${isDone ? 'text-indigo-950 line-through opacity-70' : 'text-slate-900'}`}>
                  {m.title}
                </h5>
                <p className={`text-slate-500 text-xs mt-1.5 leading-relaxed font-sans font-medium ${isDone ? 'opacity-65' : ''}`}>
                  {m.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
