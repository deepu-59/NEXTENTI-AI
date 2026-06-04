import React, { useState } from 'react';
import { 
  Milestone, 
  Sparkles, 
  Activity, 
  HelpCircle, 
  ShieldAlert, 
  Compass, 
  GraduationCap, 
  Zap, 
  BookOpen, 
  Smile, 
  AlertCircle,
  Terminal,
  Trophy,
  Sliders,
  CheckSquare,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Scenario {
  id: number;
  title: string;
  stage: string; // 'Year 1' | 'Year 2' | 'Year 3' | 'Year 4'
  description: string;
  options: {
    text: string;
    metrics: { gpa: number; portfolio: number; stress: number };
    feedback: string;
  }[];
}

const SCENARIOS: Scenario[] = [
  {
    id: 1,
    title: "The National Hackathon Clash",
    stage: "Year 2 Autumn Special",
    description: "A prestigious 48-hour National Smart India Hackathon is scheduled exactly two days before your B.Tech semester mid-term theory examinations. You are the lead developer of your team. How do you balance this?",
    options: [
      {
        text: "Commit 100% to the Hackathon. Bunk all mid-term study loops and code through the night.",
        metrics: { gpa: -1.2, portfolio: 4, stress: 3 },
        feedback: "Incredible choice! Your team won 1st Prize of ₹1 Lakh! Tech startups love your prototype. However, your mid-term GPA dropped to 6.1. Traditional tech firms with rigid 7.5 CGPA cut-offs might block your entry on screening day."
      },
      {
        text: "Decline the Hackathon. Lock yourself in the central library to secure a perfect 9.8 CGPA.",
        metrics: { gpa: 1.5, portfolio: -2, stress: -1 },
        feedback: "Smart academic focus! Your GPA is a spectacular 9.5, unlocking eligibility for every premium consultancy. However, your Git portfolio has zero actual projects, making it tough to clear grueling technical interviews."
      },
      {
        text: "The Smart Compromise. Work 15 hours on a simple, modular MVP and study key exam topics via summaries.",
        metrics: { gpa: 0.5, portfolio: 2, stress: 1 },
        feedback: "The engineer's way! Your team did not place 1st but built a working prototype. You scored a balanced 8.2 CGPA and have an attractive portfolio entry. Balanced and sustainable!"
      }
    ]
  },
  {
    id: 2,
    title: "Repetitive College Labs vs Machine Learning Studies",
    stage: "Year 3 Winter Cycle",
    description: "The official University lab manual feels 10 years outdated (performing basic spreadsheet formulas or manual surveying loops). However, you want to learn deep learning transformer nets. What do you do?",
    options: [
      {
        text: "Bunk the labs entirely. Study neural network math inside a tea-shop with online lectures.",
        metrics: { gpa: -1.8, portfolio: 5, stress: 2 },
        feedback: "Bold self-guided learning! You deployed 2 state-of-the-art model classifiers. But the lab supervisor gave you a 'Year-Back' warning for failing the 75% attendance threshold. You must run after professors for grace attendance."
      },
      {
        text: "Attend every lab, write the record manuals perfectly, and follow guidelines strictly.",
        metrics: { gpa: 1.2, portfolio: -3, stress: -2 },
        feedback: "A model student! Professors love you and gave you a 10/10 in lab internals. But when interviewed, you couldn't explain how a basic cloud API operates. Your portfolio is blank."
      },
      {
        text: "The Automation Hack. Complete all lab exercises in 1 hour by writing quick scripts, then study ML on your phone in the lab.",
        metrics: { gpa: 0.8, portfolio: 3, stress: 1 },
        feedback: "Genius! You completed the official manual via script automations (earning props from your batchmates) and read deep neural net documentations under the desk. Dynamic allocation of brain cycles!"
      }
    ]
  },
  {
    id: 3,
    title: "Placement Battle: Core Chip Dev vs Massive Software Salary",
    stage: "Year 4 Placement Week",
    description: "You have double offers! Offer A is a high-wage Software Engineering role (not your absolute passion). Offer B is an entry-level Hardware Embedded Engineer role at a semiconductor startup with lower salary initially.",
    options: [
      {
        text: "Accept the high-wage Software role. Safety, cash, and high starting comfort index.",
        metrics: { gpa: 0, portfolio: 1, stress: 2 },
        feedback: "Financially secure! Starting wages are excellent, but you spend your days maintaining massive corporate legacy logic databases instead of building actual inventions. Watch out for burnout."
      },
      {
        text: "Accept the semiconductor startup. Passionate, device-centric, but lower starting pay.",
        metrics: { gpa: 0, portfolio: 5, stress: 3 },
        feedback: "High-risk, high-growth trajectory! You work 12-hour days on PCB layouts. Within 2 years, your VLSI skills make you irreplaceable. Salary triples on your next switch to Qualcomm!"
      }
    ]
  }
];

interface YearSyllabus {
  year: string;
  focus: string;
  fundamentalSubjects: string[];
  expectedProject: string;
  internshipPlan: string;
  internshipMetrics: string;
}

const TIMELINE_DATA: YearSyllabus[] = [
  {
    year: "Year 1 (Foundations)",
    focus: "Basic Sciences & Applied Mathematics",
    fundamentalSubjects: ["Engineering Mathematics-I (Calculus & Matrices)", "Engineering Physics (Optics & Wave dynamics)", "Basic Electrical & Electronics", "Programming Fundamentals (C language)"],
    expectedProject: "Develop a basic logic game or automated numeric calculator in clean C language.",
    internshipPlan: "Skill Acquisition Phase: Complete basic logic courses and register on Git.",
    internshipMetrics: "Attendance threshold: 75% required. CGPA goal: Maintain > 8.0."
  },
  {
    year: "Year 2 (Core Specialization)",
    focus: "Theoretical Core Frameworks",
    fundamentalSubjects: ["Data Structures & Algorithms / Digital Logic Design", "Operating System Structures", "Analog Circuit Designs / Kinematics of Machines", "Discrete Mathematics & Statistical Probability"],
    expectedProject: "Construct a local multi-threaded file manager of circuit PCB designs.",
    internshipPlan: "Self-Guided Micro projects: Participate in college technical fests and mid-scale hackathons.",
    internshipMetrics: "Portfolio weight starting to compile. Select primary language specialization."
  },
  {
    year: "Year 3 (Practical Depths)",
    focus: "Industry Applications & Electives",
    fundamentalSubjects: ["Computer Network Communications / VLSI Design", "Database architecturing (SQL / NoSQL)", "Machine Learning Fundamentals / Gas Turbines", "Artificial Intelligence & Computational Intelligence"],
    expectedProject: "Build an end-to-end full stack application, custom VLSI controller or robotic sensor kit.",
    internshipPlan: "Industrial Internships: Apply for 2-month corporate summer training cycles.",
    internshipMetrics: "Mock placement tests starting. Build an elite technical resume."
  },
  {
    year: "Year 4 (Industrial Launchpad)",
    focus: "Major Capstones & Placements",
    fundamentalSubjects: ["Information Security / Advanced Automation", "Cloud Architectures & DevOps deployments", "Major Capstone Project Defense", "Industrial Professional Ethics"],
    expectedProject: "Deploy a massive capstone research prototype or functional product on the active cloud.",
    internshipPlan: "Full-Time Placement Plottings: Complete intensive interview rounds with top firms.",
    internshipMetrics: "Final CGPA closure. Transition into design analyst roles."
  }
];

export const RealitySimulator: React.FC = () => {
  const [activeTab, setActiveTab ] = useState('syllabus'); // 'syllabus' | 'simulator'
  const [activeYearIdx, setActiveYearIdx] = useState(0);

  // Simulator stats
  const [simulatorStep, setSimulatorStep] = useState(0);
  const [cgpa, setCgpa] = useState(8.0);
  const [portfolioRating, setPortfolioRating] = useState(5.0);
  const [stressFactor, setStressFactor] = useState(4.0);
  const [completedScenarios, setCompletedScenarios] = useState<Record<number, number>>({});

  const handleChoice = (scenarioId: number, optionIdx: number) => {
    if (completedScenarios[scenarioId] !== undefined) return;

    const scenario = SCENARIOS.find(s => s.id === scenarioId);
    if (!scenario) return;

    const choice = scenario.options[optionIdx];
    
    // Modify dynamic stats
    setCgpa(prev => {
      const next = Number((prev + choice.metrics.gpa).toFixed(2));
      return Math.min(Math.max(next, 5.0), 10.0);
    });
    setPortfolioRating(prev => {
      const next = Number((prev + choice.metrics.portfolio).toFixed(1));
      return Math.min(Math.max(next, 1.0), 10.0);
    });
    setStressFactor(prev => {
      const next = Number((prev + choice.metrics.stress).toFixed(1));
      return Math.min(Math.max(next, 1.0), 10.0);
    });

    setCompletedScenarios(prev => ({
      ...prev,
      [scenarioId]: optionIdx
    }));
  };

  const currentScenario = SCENARIOS[simulatorStep];

  const resetSimulator = () => {
    setCgpa(8.0);
    setPortfolioRating(5.0);
    setStressFactor(4.0);
    setCompletedScenarios({});
    setSimulatorStep(0);
  };

  const getStressEmoji = (lvl: number) => {
    if (lvl >= 8) return '🔥 Exhausted';
    if (lvl >= 5) return '⚡ High Alert';
    return '🍃 Balanced';
  };

  const getPortfolioRatingLevel = (lvl: number) => {
    if (lvl >= 8) return '🏆 Elite Portfolio';
    if (lvl >= 5) return '🛠️ Practical Portfolio';
    return '📄 Blank Resume';
  };

  const syllabusTabStyle = activeTab === 'syllabus' 
    ? 'bg-indigo-600 text-white shadow-md' 
    : 'bg-white hover:bg-slate-50 border border-slate-200 text-slate-700';

  const simulatorTabStyle = activeTab === 'simulator' 
    ? 'bg-indigo-600 text-white shadow-md' 
    : 'bg-white hover:bg-slate-50 border border-slate-200 text-slate-700';

  return (
    <div className="space-y-6">
      
      {/* Selector Navigation */}
      <div className="flex gap-4 border-b border-slate-250/40 pb-4">
        <button
          onClick={() => setActiveTab('syllabus')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${syllabusTabStyle}`}
        >
          <BookOpen className="w-3.5 h-3.5 inline mr-1.5" />
          4-Year Curriculum Timeline
        </button>
        <button
          onClick={() => setActiveTab('simulator')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${simulatorTabStyle}`}
        >
          <Activity className="w-3.5 h-3.5 inline mr-1.5 animate-pulse" />
          Interactive Choice Simulator
        </button>
      </div>

      <AnimatePresence mode="wait">
        {/* T1: YEAR SYLLABUS DISCOVERY */}
        {activeTab === 'syllabus' && (
          <motion.div
            key="syllabus-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6"
          >
            {/* Timeline Stepper */}
            <div className="md:col-span-1 space-y-2">
              {TIMELINE_DATA.map((data, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveYearIdx(idx)}
                  className={`w-full text-left p-4 rounded-xl border flex items-center gap-3 transition-all cursor-pointer ${
                    activeYearIdx === idx 
                      ? 'border-indigo-500 bg-indigo-50/20 text-indigo-950 font-bold' 
                      : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-full font-mono text-xs flex items-center justify-center shrink-0 ${
                    activeYearIdx === idx ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'
                  }`}>
                    {idx + 1}
                  </span>
                  <span className="text-xs truncate">{data.year.split(' ')[0] + ' ' + data.year.split(' ')[1]}</span>
                </button>
              ))}

              <div className="p-4 bg-amber-50 border border-amber-100/60 rounded-xl mt-6">
                <span className="text-[10px] font-mono font-bold text-amber-800 uppercase block">SIMULATOR WARNING</span>
                <p className="text-[11px] text-slate-600 mt-2 leading-relaxed font-semibold">
                  Engineering syllabi and placement eligibility cutoffs are strict in Indian universities. GPA below 7.5 instantly triggers screening failures at massive top-tier tech recruitments.
                </p>
              </div>
            </div>

            {/* Core Syllabus Details Panel */}
            <div className="md:col-span-3">
              <div className="bg-white border border-slate-200/80 rounded-3xl p-8 shadow-xl shadow-slate-100 space-y-6">
                <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                  <span className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-150 text-indigo-600">
                    <GraduationCap className="w-5.5 h-5.5" />
                  </span>
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-lg leading-none">
                      {TIMELINE_DATA[activeYearIdx].year}
                    </h4>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-1 block">
                      CURRICULUM SPECIALIZATION: {TIMELINE_DATA[activeYearIdx].focus}
                    </span>
                  </div>
                </div>

                {/* Core subjects */}
                <div className="space-y-3">
                  <h5 className="font-bold text-slate-800 text-xs uppercase tracking-wider font-mono">
                    Essential Syllabus Coursewares
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {TIMELINE_DATA[activeYearIdx].fundamentalSubjects.map((sub, i) => (
                      <div key={i} className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 font-semibold flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0"></span>
                        <span>{sub}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Expected prototype project details */}
                <div className="p-4 bg-indigo-50/15 border border-indigo-100/40 rounded-xl space-y-1.5">
                  <span className="text-[10px] font-mono tracking-wider font-bold text-indigo-700 uppercase">
                    YEARLY CAPSTONE BENCHMARK
                  </span>
                  <h6 className="font-bold text-slate-900 text-sm">
                    Syllabus Practical Project:
                  </h6>
                  <p className="text-slate-600 text-xs leading-relaxed font-sans font-semibold">
                    {TIMELINE_DATA[activeYearIdx].expectedProject}
                  </p>
                </div>

                {/* Internship & Placement details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 border border-slate-200/50 rounded-xl">
                    <span className="text-[10px] text-slate-400 font-mono font-bold block">INTERNSHIP SCHEDULE</span>
                    <p className="text-slate-655 text-xs font-semibold mt-1.5 leading-relaxed">
                      {TIMELINE_DATA[activeYearIdx].internshipPlan}
                    </p>
                  </div>
                  <div className="p-4 border border-slate-200/50 rounded-xl">
                    <span className="text-[10px] text-slate-400 font-mono font-bold block">SUCCESS METRICS REQUIRED</span>
                    <p className="text-slate-655 text-xs font-semibold mt-1.5 leading-relaxed">
                      {TIMELINE_DATA[activeYearIdx].internshipMetrics}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        )}

        {/* T2: INTERACTIVE SIMULATOR */}
        {activeTab === 'simulator' && (
          <motion.div
            key="simulator-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Realtime Stats HUD */}
            <div className="lg:col-span-1 bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 space-y-6 relative overflow-hidden self-start shadow-xl shadow-slate-100">
              <div className="absolute right-[-10%] top-[-10%] w-[150px] h-[150px] rounded-full bg-indigo-500/10 blur-2xl pointer-events-none"></div>

              <div>
                <span className="text-indigo-400 font-mono text-[9px] font-bold tracking-widest uppercase block">REAL-TIME HUD</span>
                <h4 className="font-bold text-white text-base tracking-tight mt-0.5">My Simulation Coordinates</h4>
              </div>

              {/* CGPA gauge */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-300 font-sans">Accumulated CGPA</span>
                  <span className="text-slate-100 font-mono">{cgpa} / 10.0</span>
                </div>
                <div className="h-2 w-full bg-white/15 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-300 ${
                      cgpa >= 8.5 ? 'bg-emerald-500' : cgpa >= 7.5 ? 'bg-indigo-400' : 'bg-red-500'
                    }`}
                    style={{ width: `${cgpa * 10}%` }}
                  ></div>
                </div>
                {cgpa < 7.5 && (
                  <span className="text-[9px] font-bold text-red-400 block tracking-wide uppercase">⚠️ UNDER CRITICAL PLACEMENT CUT-OFF</span>
                )}
              </div>

              {/* Portfolio quality */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-300 font-sans">Portfolio strength</span>
                  <span className="text-slate-100 font-mono">{portfolioRating} / 10.0</span>
                </div>
                <div className="h-2 w-full bg-white/15 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-indigo-500 rounded-full transition-all duration-300"
                    style={{ width: `${portfolioRating * 10}%` }}
                  ></div>
                </div>
                <span className="text-[10px] text-slate-400 font-medium italic block">Status: {getPortfolioRatingLevel(portfolioRating)}</span>
              </div>

              {/* Stress Factor */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-300">Stress Indicator</span>
                  <span className="text-slate-100 font-mono">{stressFactor} / 10.0</span>
                </div>
                <div className="h-2 w-full bg-white/15 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-300 ${
                      stressFactor >= 8.0 ? 'bg-red-500 animate-pulse' : 'bg-amber-500'
                    }`}
                    style={{ width: `${stressFactor * 10}%` }}
                  ></div>
                </div>
                <span className="text-[10px] text-slate-400 font-medium italic block">Physiology: {getStressEmoji(stressFactor)}</span>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                <span className="text-[11px] text-slate-400 font-sans font-medium">Scenarios locked: {Object.keys(completedScenarios).length} / {SCENARIOS.length}</span>
                <button
                  onClick={resetSimulator}
                  className="px-3 py-1.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl text-[10px] font-mono font-bold uppercase transition-all cursor-pointer"
                >
                  Hard Reset Coordinates
                </button>
              </div>
            </div>

            {/* Active Choice Card */}
            <div className="lg:col-span-2">
              <div className="bg-white border border-slate-200/80 rounded-3xl p-8 shadow-xl shadow-slate-100 space-y-6 relative min-h-[400px] flex flex-col justify-between">
                
                {currentScenario ? (
                  <div className="space-y-5">
                    {/* Scenario header */}
                    <div className="flex justify-between items-center gap-4 pb-4 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <Terminal className="w-5 h-5 text-indigo-600 shrink-0" />
                        <h4 className="font-extrabold text-slate-900 text-sm sm:text-base tracking-tight leading-none">
                          {currentScenario.title}
                        </h4>
                      </div>
                      <span className="px-2.5 py-0.5 bg-indigo-50 border border-indigo-100 rounded text-[9px] font-mono font-bold text-indigo-700 uppercase shrink-0">
                        {currentScenario.stage}
                      </span>
                    </div>

                    <p className="text-slate-655 text-xs sm:text-sm leading-relaxed font-sans font-medium">
                      {currentScenario.description}
                    </p>

                    {/* Options list */}
                    <div className="space-y-3.5 pt-2">
                      {currentScenario.options.map((opt, oIdx) => {
                        const isSelected = completedScenarios[currentScenario.id] === oIdx;
                        const isScenarioResolved = completedScenarios[currentScenario.id] !== undefined;

                        return (
                          <div key={oIdx} className="space-y-2">
                            <button
                              disabled={isScenarioResolved}
                              onClick={() => handleChoice(currentScenario.id, oIdx)}
                              className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-4 cursor-pointer outline-none ${
                                isSelected
                                  ? 'border-indigo-600 bg-indigo-50/25 text-indigo-950 font-bold'
                                  : isScenarioResolved
                                    ? 'border-slate-150 bg-slate-50/30 text-slate-400 opacity-60'
                                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                              }`}
                            >
                              <div className={`w-5 h-5 rounded-full border mt-0.5 flex flex-shrink-0 items-center justify-center text-xs font-mono font-bold ${
                                isSelected 
                                  ? 'bg-indigo-600 border-indigo-600 text-white' 
                                  : 'bg-white text-slate-400'
                              }`}>
                                {oIdx + 1}
                              </div>
                              <span className="text-xs sm:text-sm font-semibold leading-relaxed shrink">{opt.text}</span>
                            </button>

                            {/* Feedback blocks under cards */}
                            <AnimatePresence>
                              {isSelected && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-700 leading-relaxed space-y-3 font-medium"
                                >
                                  <div className="flex gap-4 border-b border-slate-200/60 pb-2">
                                    <span className="font-bold text-indigo-600 uppercase font-mono tracking-wider text-[10px]">DIAGNOSTIC TELEMETRY REPERCUSSIONS:</span>
                                    <div className="flex gap-3 text-[10px] font-bold">
                                      <span className={opt.metrics.gpa >= 0 ? "text-emerald-600" : "text-red-500"}>CGPA: {opt.metrics.gpa >= 0 ? `+${opt.metrics.gpa}` : opt.metrics.gpa}</span>
                                      <span className={opt.metrics.portfolio >= 0 ? "text-indigo-600" : "text-red-500"}>Portfolio: {opt.metrics.portfolio >= 0 ? `+${opt.metrics.portfolio}` : opt.metrics.portfolio}</span>
                                      <span className={opt.metrics.stress >= 0 ? "text-amber-600" : "text-emerald-500"}>Stress: {opt.metrics.stress >= 0 ? `+${opt.metrics.stress}` : opt.metrics.stress}</span>
                                    </div>
                                  </div>
                                  <p>{opt.feedback}</p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  // Simulator finalized screen
                  <div className="text-center space-y-6 py-8 flex flex-col justify-center items-center h-full">
                    <div className="w-14 h-14 rounded-full bg-indigo-50 border border-indigo-150 text-indigo-600 flex items-center justify-center mx-auto shadow-md">
                      <Trophy className="w-7 h-7" />
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="font-extrabold text-slate-900 text-xl tracking-tight leading-none">
                        Simulation Completed Successfully!
                      </h4>
                      <p className="text-slate-500 text-xs sm:text-sm font-semibold max-w-md mx-auto leading-relaxed">
                        You successfully navigated crucial semesters of the B.Tech framework loop. Check your final metrics on the HUD.
                      </p>
                    </div>

                    <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl text-left text-xs max-w-sm space-y-2 font-medium">
                      <span className="font-bold text-slate-800 tracking-wider font-mono">NEXTENTI EVALUATION CARD:</span>
                      {cgpa >= 7.5 && portfolioRating >= 5.0 ? (
                        <p className="text-slate-600 leading-relaxed">
                          🎉 **Outstanding Balance!** You maintained a GPA exceeding the 7.5 threshold, preserving eligibility for tier-1 companies, while compiling a robust software/hardware portfolio index.
                        </p>
                      ) : cgpa < 7.5 ? (
                        <p className="text-slate-600 leading-relaxed font-sans">
                          🚨 **Syllabus Priority Warning.** Your GPA fell to **{cgpa}**. Rigid companies will block you instantly. Consider focusing on structured university syllabus preparation.
                        </p>
                      ) : (
                        <p className="text-slate-600 leading-relaxed">
                          ⚠️ **Syllabus Theory Sandbox.** Your GPA is outstanding, but your practical portfolio index is very low. Companies may find you dry on engineering applications.
                        </p>
                      )}
                    </div>

                    <div>
                      <button
                        onClick={resetSimulator}
                        className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 active:scale-95 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shadow-sm shadow-indigo-100"
                      >
                        Reset & Run Simulation Again
                      </button>
                    </div>
                  </div>
                )}

                {/* Next Sim stepper controllers */}
                {currentScenario && completedScenarios[currentScenario.id] !== undefined && (
                  <div className="mt-8 pt-4 border-t border-slate-100 flex justify-end">
                    <button
                      onClick={() => setSimulatorStep(prev => prev + 1)}
                      className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <span>Advance Semester Timeline</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
