import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  GraduationCap, 
  Target, 
  Heart, 
  BookMarked,
  Sliders,
  Check
} from 'lucide-react';
import { motion } from 'motion/react';

interface OnboardingProps {
  onComplete: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const { profile, updateFullProfile, error, setError } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Form states matching user request parameters
  const [fullName, setFullName] = useState(profile?.fullName || '');
  const [age, setAge] = useState<number>(18);
  const [stream, setStream] = useState('MPC'); // MPC, BiPC, CEC, HEC, Other
  const [interests, setInterests] = useState('');
  const [favoriteSubjects, setFavoriteSubjects] = useState('');
  const [careerGoals, setCareerGoals] = useState('');
  const [skills, setSkills] = useState('');
  const [strengths, setStrengths] = useState('');
  const [weaknesses, setWeaknesses] = useState('');

  const nextStep = () => {
    if (step === 1) {
      if (!fullName.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (age < 15 || age > 30) {
        setError('Please enter a valid age.');
        return;
      }
    }
    setError(null);
    setStep(prev => prev + 1);
  };

  const prevStep = () => {
    setError(null);
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await updateFullProfile({
        fullName,
        age: Number(age),
        stream,
        interests,
        favoriteSubjects,
        careerGoals,
        skills,
        strengths,
        weaknesses,
        completedOnboarding: true,
        // Preset default progress maps
        roadmapProgress: {
          'complete_onboarding': true,
          'solve_cognitive_assessment': false,
          'explore_structural_branches': false,
          'conduct_reality_syllabi_trials': false,
          'conduct_first_mentor_chat': false
        },
        savedBranches: []
      });
      onComplete();
    } catch (err: any) {
      setError(err?.message || 'Failed to submit student credentials.');
    } finally {
      setLoading(false);
    }
  };

  const streamsList = [
    { key: 'MPC', label: 'MPC (Maths, Physics, Chemistry)', desc: 'Standard engineering prep' },
    { key: 'BiPC', label: 'BiPC (Biology, Physics, Chemistry)', desc: 'Medical or Bio-engineering' },
    { key: 'CEC', label: 'CEC (Commerce, Economics, Civics)', desc: 'Business/FinTech inclinations' },
    { key: 'HEC', label: 'HEC (History, Economics, Civics)', desc: 'Humanities & social research' },
    { key: 'Other', label: 'Other Stream Specialization', desc: 'Alternative backgrounds' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-6 lg:px-8 relative overflow-hidden">
      {/* Background grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none"></div>
      
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-200/20 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-300/10 blur-3xl pointer-events-none"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-2xl bg-white border border-slate-200/80 rounded-3xl shadow-xl shadow-slate-100 p-8 z-10 relative">
        {/* Progress Bar Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center text-xs font-mono font-bold tracking-wider text-slate-400 uppercase sm:px-1">
            <span>Student Onboarding Setup</span>
            <span className="text-indigo-600">Phase {step} of 3</span>
          </div>
          <div className="mt-3.5 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-600 rounded-full transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-3.5 bg-red-50 text-red-700 font-sans font-medium text-xs rounded-xl border border-red-100 shadow-sm flex items-center gap-2">
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* STEP 1: Personal Coordinates */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="space-y-1.5">
                <span className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 inline-flex">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  Academic Coordinates Setup
                </h3>
                <p className="text-slate-500 text-xs font-medium font-sans">
                  Let&apos;s map your foundational academic environment so we can calibrate NEXTENTI AI correctly.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Student Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="E.g., Aniket Rao"
                    className="w-full px-4 py-2.5 text-sm bg-slate-5 font-sans border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Current Age
                  </label>
                  <input
                    type="number"
                    required
                    min={15}
                    max={30}
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full px-4 py-2.5 text-sm bg-slate-5 font-sans border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                  Intermediate / 12th Grade Stream
                </label>
                <div className="space-y-3">
                  {streamsList.map((item) => (
                    <label
                      key={item.key}
                      onClick={() => setStream(item.key)}
                      className={`flex items-start gap-4 p-3.5 border ${
                        stream === item.key 
                          ? 'border-indigo-500 bg-indigo-50/20 shadow-sm' 
                          : 'border-slate-200/80 hover:bg-slate-50'
                      } rounded-xl cursor-pointer transition-all`}
                    >
                      <input
                        type="radio"
                        name="stream"
                        checked={stream === item.key}
                        onChange={() => {}}
                        className="sr-only"
                      />
                      <div className={`w-4 h-4 rounded-full border mt-1.5 flex items-center justify-center flex-shrink-0 ${
                        stream === item.key ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-350 bg-white'
                      }`}>
                        {stream === item.key && <Check className="w-2.5 h-2.5 stroke-[4]" />}
                      </div>
                      <div>
                        <span className="block text-xs font-extrabold text-slate-900">{item.label}</span>
                        <span className="block text-[11px] text-slate-400 mt-0.5 leading-relaxed font-semibold">{item.desc}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Interests, Subjects, Goals */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="space-y-1.5">
                <span className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 inline-flex">
                  <Target className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  Academic Passions & Targets
                </h3>
                <p className="text-slate-500 text-xs font-medium font-sans">
                  Detail what topics trigger your cognitive curiosity. Our AI mentor references this context during prompts.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Academic / Career Interests
                  </label>
                  <input
                    type="text"
                    required
                    value={interests}
                    onChange={(e) => setInterests(e.target.value)}
                    placeholder="E.g., Robotics, App Development, Crypto, Sustainable builds"
                    className="w-full px-4 py-2.5 text-sm bg-slate-5 font-sans border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
                  />
                  <span className="text-[10px] text-slate-400 mt-1 block">Separate interests with commas.</span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Favorite High-School Subjects
                  </label>
                  <input
                    type="text"
                    required
                    value={favoriteSubjects}
                    onChange={(e) => setFavoriteSubjects(e.target.value)}
                    placeholder="E.g., Matrices, Electromagnetic Induction, Calculus, Mechanics"
                    className="w-full px-4 py-2.5 text-sm bg-slate-5 font-sans border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Specific Long-term Career Goals
                  </label>
                  <textarea
                    required
                    value={careerGoals}
                    onChange={(e) => setCareerGoals(e.target.value)}
                    rows={3}
                    placeholder="E.g., I want to build advanced autonomous drones for space exploration, or build large scale web products as a tech lead."
                    className="w-full px-4 py-2.5 text-sm bg-slate-5 font-sans border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium resize-none"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Strengths, Weaknesses, Skills */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="space-y-1.5">
                <span className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 inline-flex">
                  <Sliders className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  Trait & Behavioral Profiles
                </h3>
                <p className="text-slate-500 text-xs font-medium font-sans">
                  Honest reflection here ensures our diagnostic matrix recommends engineering fields where you excel naturally.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Current Skills (Languages, tools, logic, basic codes)
                  </label>
                  <input
                    type="text"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    placeholder="E.g., Python basic constructs, Arduino, AutoCAD basics, Video Editing"
                    className="w-full px-4 py-2.5 text-sm bg-slate-5 font-sans border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Key Strengths (Mindsets, problem-solutions)
                  </label>
                  <input
                    type="text"
                    required
                    value={strengths}
                    onChange={(e) => setStrengths(e.target.value)}
                    placeholder="E.g., High patience during coding bugs, Spatial reasoning, Strong memory"
                    className="w-full px-4 py-2.5 text-sm bg-slate-5 font-sans border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Personal Weaknesses / Areas for Improvement
                  </label>
                  <input
                    type="text"
                    required
                    value={weaknesses}
                    onChange={(e) => setWeaknesses(e.target.value)}
                    placeholder="E.g., Stage fright, easily distracted under loose timelines, lack of hardware tools"
                    className="w-full px-4 py-2.5 text-sm bg-slate-5 font-sans border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all font-medium"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Stepper Controllers */}
          <div className="pt-6 border-t border-slate-100 flex justify-between items-center bg-slate-50 -mx-8 -mb-8 p-6 px-8 rounded-b-3xl">
            {step > 1 ? (
              <button
                type="button"
                onClick={prevStep}
                className="px-4 py-2.5 border border-slate-200 hover:bg-slate-100 text-slate-650 font-semibold text-xs rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Go Back</span>
              </button>
            ) : (
              <div></div>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={nextStep}
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ml-auto"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-semibold text-xs rounded-xl transition-all shadow-md shadow-indigo-100 flex items-center gap-1.5 cursor-pointer disabled:opacity-75"
              >
                {loading ? (
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <Sparkles className="w-3.5 h-3.5 inline" />
                )}
                <span>Generate Student Profile</span>
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
