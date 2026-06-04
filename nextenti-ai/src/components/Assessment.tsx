import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Award, 
  ArrowRight, 
  ArrowLeft, 
  HelpCircle, 
  Brain, 
  Sliders, 
  CheckCircle2, 
  Save, 
  Sparkles,
  Zap,
  Cpu,
  Bookmark
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AssessmentProps {
  onComplete: () => void;
}

interface Question {
  id: number;
  question: string;
  category: 'personality' | 'logic' | 'creativity' | 'math' | 'hardware_vs_software' | 'communication';
  options: {
    text: string;
    scores: Record<string, number>; // Weights mapped to department keys
  }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "When you see an error in a digital application, which is your natural reaction?",
    category: "hardware_vs_software",
    options: [
      { text: "Curiosity about the code, wondering what logical break caused it in the software.", scores: { "CSE": 5, "IT": 5, "AIDS": 3 } },
      { text: "Wondering what data patterns the app handles and how algorithms deal with it.", scores: { "AIDS": 5, "CSE": 3 } },
      { text: "Wondering if it's a chip heating problem or a hardware motherboard lag issue.", scores: { "ECE": 5, "EEE": 4 } },
      { text: "Analyzing the visual flow and UI of the application.", scores: { "IT": 4, "CSE": 2 } }
    ]
  },
  {
    id: 2,
    question: "Which high-school science topic interested you most during study loops?",
    category: "logic",
    options: [
      { text: "Logic Gates, basic computer circuits, binary and boolean logic algebra.", scores: { "ECE": 5, "CSE": 4, "EEE": 3 } },
      { text: "Electromagnetic fields, transformers, power grids and generators.", scores: { "EEE": 5, "ECE": 3 } },
      { text: "Mechanics, thermodynamics, gears, and motion physics.", scores: { "ME": 5, "Civil": 2 } },
      { text: "Statistical formulas, matrix determinants, probability distributions.", scores: { "AIDS": 5, "CSE": 3 } }
    ]
  },
  {
    id: 3,
    question: "If you are given a weekend puzzle challenge, what do you prefer to resolve?",
    category: "creativity",
    options: [
      { text: "Writing a small loop script in Python to automate solving it.", scores: { "CSE": 5, "IT": 4 } },
      { text: "Finding mathematical patterns inside large datasets or Excel sheets.", scores: { "AIDS": 5, "CSE": 3 } },
      { text: "Building a small automated gadget using circuit lines or Arduino.", scores: { "ECE": 5, "EEE": 4 } },
      { text: "Designing or sketching structural frameworks of architectural plans.", scores: { "Civil": 5, "ME": 3 } }
    ]
  },
  {
    id: 4,
    question: "How do you rate your comfort level with raw mathematical calculus and complex numbers?",
    category: "math",
    options: [
      { text: "I absolutely love complex mathematics and equations; they feel beautiful and logical.", scores: { "AIDS": 5, "EEE": 4, "CSE": 4 } },
      { text: "I can solve standard equations fine, but I prefer practical real-word scenarios.", scores: { "CSE": 3, "ECE": 4, "IT": 5 } },
      { text: "I excel at geometric space representations, trigonometry, and physical forces.", scores: { "Civil": 5, "ME": 5 } },
      { text: "I prefer logic puzzles and flowcharting over intensive abstract matrix algebra.", scores: { "IT": 5, "CSE": 3 } }
    ]
  },
  {
    id: 5,
    question: "If you visited a manufacturing factory, what draws your immediate attention?",
    category: "hardware_vs_software",
    options: [
      { text: "The heavy machinery, giant gears, hydraulic valves, and kinetic flow conveyor belts.", scores: { "ME": 5, "Civil": 2 } },
      { text: "The automated robotic arm controllers, micro-chips, PCB sensor lines, and logic gates.", scores: { "ECE": 5, "EEE": 3, "CSE": 2 } },
      { text: "The power generators, high-voltage transformers, and primary electrical grids.", scores: { "EEE": 5, "ECE": 2 } },
      { text: "The software software monitors that control the entire inventory via cloud servers.", scores: { "IT": 5, "CSE": 4, "AIDS": 3 } }
    ]
  },
  {
    id: 6,
    question: "What scale of engineering solutions excites you the most?",
    category: "personality",
    options: [
      { text: "Microscopic structures like silicon chips, nanobots, and embedded microcontrollers.", scores: { "ECE": 5, "EEE": 3 } },
      { text: "Invisible logical architectures like cloud infrastructure, codebases, and databases.", scores: { "CSE": 5, "IT": 5 } },
      { text: "Macro-level physical projects like skyscrapers, bridges, metros, and complex dams.", scores: { "Civil": 5, "ME": 3 } },
      { text: "Intelligent systems like neural networks, generative AI, and automated prediction maps.", scores: { "AIDS": 5, "CSE": 4 } }
    ]
  },
  {
    id: 7,
    question: "In a collaborative project setting, where do you find yourself contributing with ease?",
    category: "communication",
    options: [
      { text: "Structuring logic plans, flowcharts and programming the primary algorithm blocks.", scores: { "CSE": 5, "AIDS": 4 } },
      { text: "Analyzing raw project requirements, dataset metrics, and building stats dashboards.", scores: { "AIDS": 5, "IT": 4 } },
      { text: "Connecting hardware peripherals, tracing circuitry, or working on solid structures.", scores: { "ECE": 4, "EEE": 4, "ME": 3 } },
      { text: "Documenting reports, communicating with sponsors, and pitching presentation cards.", scores: { "IT": 5, "Civil": 3 } }
    ]
  },
  {
    id: 8,
    question: "When you hear about 'Renewable Energy Systems', what is your primary interest?",
    category: "creativity",
    options: [
      { text: "Smart electric grids, low-loss transmission, lithium battery systems, and electric vehicles.", scores: { "EEE": 5, "ECE": 3 } },
      { text: "Designing structural solar farms, wind turbine dynamics, and hydro power plant physics.", scores: { "Civil": 4, "ME": 5 } },
      { text: "Using predictive AI and telemetry streams to optimize clean energy distribution.", scores: { "AIDS": 5, "CSE": 3 } },
      { text: "Serving solar grid data monitors via responsive dashboard architectures.", scores: { "IT": 5, "CSE": 3 } }
    ]
  },
  {
    id: 9,
    question: "In your free time on the web, what articles or YouTube videos capture your clicks?",
    category: "personality",
    options: [
      { text: "Breakdowns on how major tech companies architecture their social media servers.", scores: { "CSE": 5, "IT": 4 } },
      { text: "Breakdowns of new generative AI systems, Large Language Models, or neural networks.", scores: { "AIDS": 5, "CSE": 3 } },
      { text: "How GPU cards run silicon chips and how microchips are fabricated in massive fabs.", scores: { "ECE": 5, "EEE": 3 } },
      { text: "Mega-structures, building collapses, rocket engine dynamics, or formula 1 aerodynamics.", scores: { "ME": 4, "Civil": 5 } }
    ]
  },
  {
    id: 10,
    question: "How do you prefer to manage complex logic constraints?",
    category: "logic",
    options: [
      { text: "Breaking down complex loops into distinct recursive steps (algorithms).", scores: { "CSE": 5, "IT": 4, "AIDS": 3 } },
      { text: "Grouping variables and solving them as matrix configurations of dynamic probabilities.", scores: { "AIDS": 5, "CSE": 2 } },
      { text: "Mapping the physical flow of physical power, fluids, or solid material matrices.", scores: { "ME": 4, "Civil": 5 } },
      { text: "Drafting schematic designs, wires, power inputs, and control resistors.", scores: { "ECE": 5, "EEE": 5 } }
    ]
  },
  {
    id: 11,
    question: "How do you handle unstructured data or open-ended analytical topics?",
    category: "logic",
    options: [
      { text: "I love finding correlations, cleansing the data, and using math to find hidden patterns.", scores: { "AIDS": 5, "CSE": 3 } },
      { text: "I prefer structuring them immediately into queryable database lists.", scores: { "IT": 5, "CSE": 4 } },
      { text: "I prefer evaluating their physical properties or design thresholds.", scores: { "ME": 4, "Civil": 4 } },
      { text: "I translate them into mathematical signals and filter out noisy variables.", scores: { "ECE": 5, "EEE": 3 } }
    ]
  },
  {
    id: 12,
    question: "Which of these virtual labs or simulation exercises sounds most fun to complete?",
    category: "creativity",
    options: [
      { text: "Simulating a virtual chat bot that understands sentiment.", scores: { "AIDS": 5, "CSE": 4 } },
      { text: "Configuring a virtual web server and deploying a fully responsive chat lounge.", scores: { "IT": 5, "CSE": 4 } },
      { text: "Simulating electrical circuits with operational amplifiers and watching spark triggers.", scores: { "ECE": 5, "EEE": 4 } },
      { text: "Stressing a virtual suspension bridge under wind flows to find its snapping point.", scores: { "Civil": 5, "ME": 3 } }
    ]
  },
  {
    id: 13,
    question: "Which field of robotics sounds most challenging but thrilling to build?",
    category: "hardware_vs_software",
    options: [
      { text: "The motion controller algorithms and computer vision libraries that guide raw optical inputs.", scores: { "AIDS": 5, "CSE": 4 } },
      { text: "The chassis, shock absorbers, gear-ratio torque motors, and structural alloys.", scores: { "ME": 5, "Civil": 2 } },
      { text: "The PCBs, VLSI controllers, signal wires, and microchip sensor interfaces.", scores: { "ECE": 5, "EEE": 4 } },
      { text: "The telemetry database that streams sensor readings to on-site tablet screens.", scores: { "IT": 5, "CSE": 3 } }
    ]
  },
  {
    id: 14,
    question: "When constructing things (physical or digital), what is your design style?",
    category: "creativity",
    options: [
      { text: "Elegant modularity — highly organized, structured, clean layers that can expand easily.", scores: { "CSE": 5, "IT": 5 } },
      { text: "Precision driven — calculated exactly down to the decimal millimeter with zero tolerance.", scores: { "ME": 5, "Civil": 4 } },
      { text: "Adaptable — designed based on dynamic inputs, machine learning models, and real-time shifts.", scores: { "AIDS": 5, "CSE": 3 } },
      { text: "Interconnected — designed to interface with other systems, cables, power grids, and ports.", scores: { "ECE": 4, "EEE": 5 } }
    ]
  },
  {
    id: 15,
    question: "Which industry description matches your ultimate work comfort style?",
    category: "personality",
    options: [
      { text: "Quiet focus - sitting in front of dual screens solving code problems and building APIs.", scores: { "CSE": 5, "IT": 5 } },
      { text: "Laboratory discovery - playing with spectrum analyzers, oscilloscope scopes, and boards.", scores: { "ECE": 5, "EEE": 4 } },
      { text: "Site operations - wearing a safety helmet, visiting infrastructural setups, managing workers.", scores: { "Civil": 5, "ME": 3 } },
      { text: "Strategic analytics - training mathematical prediction weights to unlock enterprise capabilities.", scores: { "AIDS": 5, "CSE": 3 } }
    ]
  },
  {
    id: 16,
    question: "How do you react to highly math-heavy syllabi like Quantum Mechanics or VLSI?",
    category: "math",
    options: [
      { text: "Calculations excite me; the more mathematical variables there are, the cleaner the logic is.", scores: { "EEE": 5, "ECE": 5, "AIDS": 4 } },
      { text: "I can compile math equations, but I prefer linking them directly to software variables.", scores: { "CSE": 5, "IT": 4 } },
      { text: "I prefer mathematical vectors representing structures, fluid forces, or aerodynamic stresses.", scores: { "ME": 5, "Civil": 5 } },
      { text: "I prefer applied statistical tables and discrete equations.", scores: { "AIDS": 5, "IT": 4 } }
    ]
  },
  {
    id: 17,
    question: "How do you prefer to diagnose logic malfunctions?",
    category: "logic",
    options: [
      { text: "Stepping line-by-line through debuggers or print statements to check memory buffers.", scores: { "CSE": 5, "IT": 4 } },
      { text: "Running diagnostic tests on input matrices to spot mathematical training drifts.", scores: { "AIDS": 5, "CSE": 3 } },
      { text: "Using multimeters to measure resistance, voltage drops, and check circuit continuity.", scores: { "ECE": 5, "EEE": 5 } },
      { text: "Using stress tests, finite element solvers, or spatial laser scanners to map structural faults.", scores: { "ME": 4, "Civil": 5 } }
    ]
  },
  {
    id: 18,
    question: "If you had access to unlimited funding to build any business, what do you start?",
    category: "personality",
    options: [
      { text: "A global cloud hosting or server virtualization provider that competes with AWS.", scores: { "IT": 5, "CSE": 4 } },
      { text: "A deep cognitive laboratory creating advanced AI chatbots and brain interface nets.", scores: { "AIDS": 5, "CSE": 3 } },
      { text: "A semi-conductor chip fab or microchip foundry that builds high-power custom chips.", scores: { "ECE": 5, "EEE": 4 } },
      { text: "A futuristic electric vehicle manufacturer or hyperloop tunnel boring system.", scores: { "ME": 5, "Civil": 4 } }
    ]
  },
  {
    id: 19,
    question: "When reading about data breaches, you find your mind jumping to analyze:",
    category: "hardware_vs_software",
    options: [
      { text: "The network firewall configurations and encryption protocols of software endpoints.", scores: { "IT": 5, "CSE": 4 } },
      { text: "The neural network vulnerability to adversarial prompts or algorithmic data injection.", scores: { "AIDS": 5, "CSE": 3 } },
      { text: "The hardware level hacking schemes (side-channel thermal sniffing, physical tampering).", scores: { "ECE": 5, "EEE": 3 } },
      { text: "The impact on physical communications, electrical grid relays, or structural surveillance.", scores: { "EEE": 4, "Civil": 3 } }
    ]
  },
  {
    id: 20,
    question: "Ultimately, what is 'Engineering' to you?",
    category: "personality",
    options: [
      { text: "Using software algorithms to automate logic workflows and solve human problems.", scores: { "CSE": 5, "IT": 5 } },
      { text: "Using mathematical models to extract predictive knowledge from complex streams.", scores: { "AIDS": 5, "CSE": 3 } },
      { text: "Manipulating electrical signals, waves, and semiconductors to power logic gateways.", scores: { "ECE": 5, "EEE": 5 } },
      { text: "Transforming raw physical materials, gears, and thermodynamics to build tangible machines or structures.", scores: { "ME": 5, "Civil": 5 } }
    ]
  }
];

export const Assessment: React.FC<AssessmentProps> = ({ onComplete }) => {
  const { profile, updateFullProfile } = useAuth();
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [saving, setSaving] = useState(false);
  const [computedScores, setComputedScores] = useState<Record<string, number>>({});
  const [recommended, setRecommended] = useState('');

  const currentQuestion = QUESTIONS[currentQuestionIndex];

  const handleSelectOption = (optionIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: optionIndex
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      calculateResults();
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const calculateResults = () => {
    const scores: Record<string, number> = {
      "CSE": 0,
      "AIDS": 0,
      "ECE": 0,
      "EEE": 0,
      "ME": 0,
      "Civil": 0,
      "IT": 0
    };

    // Aggregate point values
    QUESTIONS.forEach(q => {
      const selectedOptionIndex = answers[q.id];
      if (selectedOptionIndex !== undefined) {
        const option = q.options[selectedOptionIndex];
        Object.entries(option.scores).forEach(([branch, val]) => {
          if (scores[branch] !== undefined) {
            scores[branch] += val;
          }
        });
      }
    });

    // Normalize scores to percentages of their theoretical maximum values
    // Max theoretical calculation
    const normalized: Record<string, number> = {};
    Object.entries(scores).forEach(([branch, rawVal]) => {
      // Find the theoretical max score possible for this branch across all questions
      let maxTheoretical = 0;
      QUESTIONS.forEach(q => {
        const maxOptVal = Math.max(...q.options.map(o => o.scores[branch] || 0));
        maxTheoretical += maxOptVal;
      });
      
      const pct = maxTheoretical > 0 ? Math.round((rawVal / maxTheoretical) * 100) : 0;
      normalized[branch] = pct;
    });

    // Determine the recommended branch
    let highestBranch = 'CSE';
    let maxPct = 0;
    Object.entries(normalized).forEach(([branch, pct]) => {
      if (pct > maxPct) {
        maxPct = pct;
        highestBranch = branch;
      }
    });

    setComputedScores(normalized);
    setRecommended(highestBranch);
    setIsFinished(true);
  };

  const handleSaveResults = async () => {
    setSaving(true);
    try {
      const answerRecord: Record<string, string> = {};
      Object.entries(answers).forEach(([qId, optIdx]) => {
        const questionObj = QUESTIONS.find(q => q.id === Number(qId));
        if (questionObj) {
          const idx = optIdx as number;
          answerRecord[`Q${qId}`] = questionObj.options[idx].text;
        }
      });

      // Update roadmap checklist
      const updatedRoadmap = {
        ...(profile?.roadmapProgress || {}),
        'solve_cognitive_assessment': true,
        'explore_structural_branches': true
      };

      await updateFullProfile({
        assessmentCompleted: true,
        assessmentAnswers: answerRecord,
        compatibilityScores: computedScores,
        recommendedPath: recommended,
        roadmapProgress: updatedRoadmap
      });

      onComplete();
    } catch (err) {
      console.error('[NEXTENTI Assessment] Save Error:', err);
    } finally {
      setSaving(false);
    }
  };

  const branchLabels: Record<string, string> = {
    "CSE": "Computer Science Engineering",
    "AIDS": "Artificial Intelligence & Data Science",
    "ECE": "Electronics & Communication Engineering",
    "EEE": "Electrical & Electronics Engineering",
    "ME": "Mechanical Engineering",
    "Civil": "Civil Engineering",
    "IT": "Information Technology"
  };

  const getPercentageColor = (pct: number) => {
    if (pct >= 80) return 'bg-emerald-500';
    if (pct >= 60) return 'bg-indigo-500';
    if (pct >= 40) return 'bg-amber-500';
    return 'bg-slate-400';
  };

  return (
    <div className="max-w-4xl mx-auto py-4">
      <AnimatePresence mode="wait">
        {!isFinished ? (
          <motion.div
            key="assessment-exam"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="bg-white border border-slate-200/80 rounded-3xl shadow-xl shadow-slate-100 p-8"
          >
            {/* Header progress tracking */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-100 mb-8">
              <div className="flex items-center gap-3">
                <span className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600">
                  <Brain className="w-5.5 h-5.5" />
                </span>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg tracking-tight">
                    NEXTENTI Career Diagnosis Test
                  </h3>
                  <span className="text-[10px] sm:text-xs font-semibold text-slate-400 block font-mono">
                    COMPREHENSIVE TRAIT ANALYSIS PANEL
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200/60 rounded-xl px-3 py-1.5 font-mono text-xs font-bold text-slate-500 select-none">
                <span>QUESTION</span>
                <span className="text-indigo-600">{currentQuestionIndex + 1}</span>
                <span className="text-slate-350">/</span>
                <span>{QUESTIONS.length}</span>
              </div>
            </div>

            {/* Trait indicator pill */}
            <div className="mb-4">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 uppercase tracking-widest font-mono">
                Category: {currentQuestion.category.replace(/_/g, ' ')}
              </span>
            </div>

            {/* Actual Question */}
            <h4 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-relaxed mb-6">
              {currentQuestion.question}
            </h4>

            {/* Answer Options list */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = answers[currentQuestion.id] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-4 cursor-pointer outline-none ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50/20 text-indigo-950 font-medium'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border mt-0.5 flex flex-shrink-0 items-center justify-center text-xs ${
                      isSelected 
                        ? 'border-indigo-600 bg-indigo-600 text-white font-bold' 
                        : 'border-slate-300 bg-white text-slate-400'
                    }`}>
                      {isSelected ? '✓' : String.fromCharCode(65 + idx)}
                    </div>
                    <span className="text-xs sm:text-sm leading-relaxed">{option.text}</span>
                  </button>
                );
              })}
            </div>

            {/* Stepper controls */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center bg-slate-50 -mx-8 -mb-8 p-6 rounded-b-3xl">
              <button
                disabled={currentQuestionIndex === 0}
                onClick={handlePrev}
                className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-650 font-bold text-xs rounded-xl disabled:opacity-40 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>

              <button
                disabled={answers[currentQuestion.id] === undefined}
                onClick={handleNext}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-bold text-xs rounded-xl disabled:opacity-40 transition-all flex items-center gap-1.5 cursor-pointer ml-auto"
              >
                <span>{currentQuestionIndex === QUESTIONS.length - 1 ? 'Calculate Assessment' : 'Next Question'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="assessment-results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border border-slate-200/80 rounded-3xl shadow-xl shadow-slate-100 p-8"
          >
            {/* Completion fireworks header */}
            <div className="text-center space-y-4 mb-8">
              <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center mx-auto text-emerald-650">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="font-extrabold text-slate-900 text-2xl tracking-tight">
                Trait Scan Finalized Successfully!
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm font-medium font-sans max-w-xl mx-auto">
                NEXTENTI cognitive algorithms have plotted your problem-solving metrics and generated a normalized department suitability analysis report.
              </p>
            </div>

            {/* Main high recommendation banner */}
            <div className="p-6 bg-indigo-600 text-white rounded-2xl shadow-md border border-indigo-700/50 mb-8 flex flex-col sm:flex-row gap-6 items-center justify-between relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1/4 opacity-15 bg-[radial-gradient(circle_at_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none"></div>

              <div className="space-y-1.5 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-white/20 rounded border border-white/10 text-[9px] uppercase tracking-widest font-bold">
                  PRIMARY PATH SUGGESTION
                </div>
                <h4 className="font-extrabold text-xl font-sans tracking-tight">
                  {branchLabels[recommended]} ({recommended})
                </h4>
                <p className="text-indigo-150 text-xs font-medium max-w-md">
                  Based on your responses, you exhibit excellent analytical patterns that match standard computer or structural workloads here perfectly.
                </p>
              </div>

              <div className="flex-shrink-0 bg-white/15 border border-white/20 rounded-2xl p-4 text-center">
                <span className="block text-2xl sm:text-3xl font-black">{computedScores[recommended]}%</span>
                <span className="block text-[9px] uppercase font-bold tracking-wider opacity-85">Match Index</span>
              </div>
            </div>

            {/* Normalized Breakdown Charts list */}
            <div>
              <h5 className="font-bold text-slate-800 text-sm mb-4 flex items-center gap-1.5 uppercase font-mono tracking-wide">
                <Sliders className="w-4 h-4 text-slate-400" />
                Normalized Suitability Index
              </h5>

              <div className="space-y-4 mb-8">
                {Object.entries(computedScores)
                  .sort((a,b) => (b[1] as number) - (a[1] as number)) // Sort highest suitability first
                  .map(([branch, pct]) => {
                    const typedPct = pct as number;
                    return (
                      <div key={branch} className="relative bg-slate-50 border border-slate-100 rounded-xl p-4">
                        <div className="flex justify-between items-center text-xs font-semibold mb-2">
                          <span className="text-slate-900 font-bold truncate max-w-[250px] sm:max-w-none">
                            {branchLabels[branch]} ({branch})
                          </span>
                          <span className="text-slate-500 font-mono tracking-tight font-bold">{typedPct}% Compatibility</span>
                        </div>
                        
                        {/* Grid progress line bar */}
                        <div className="h-2 w-full bg-slate-200/70 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${typedPct}%` }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            className={`h-full rounded-full ${getPercentageColor(typedPct)}`}
                          ></motion.div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Controls */}
            <div className="pt-6 border-t border-slate-150/40 flex justify-end gap-3">
              <button
                onClick={() => {
                  setIsFinished(false);
                  setCurrentQuestionIndex(0);
                  setAnswers({});
                }}
                className="px-4 py-2 border border-slate-200 hover:bg-slate-100 text-slate-650 font-bold text-xs rounded-xl cursor-pointer"
              >
                Reset Exam Checkpoint
              </button>
              <button
                disabled={saving}
                onClick={handleSaveResults}
                className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 active:scale-95 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-75"
              >
                {saving ? (
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <Save className="w-3.5 h-3.5" />
                )}
                <span>Authorize & Unlock Student Roadmap</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
