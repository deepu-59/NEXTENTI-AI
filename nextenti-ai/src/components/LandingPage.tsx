import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  BrainCircuit, 
  BookOpen, 
  Clock, 
  Compass, 
  ShieldCheck, 
  MessageSquare, 
  TrendingUp, 
  Workflow
} from 'lucide-react';
import { motion } from 'motion/react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-150 selection:text-indigo-900 font-sans relative overflow-hidden">
      {/* Dynamic Grid Backgrounds */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none"></div>

      {/* Decorative ambient blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-200/20 blur-3xl pointer-events-none"></div>
      <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-300/15 blur-3xl pointer-events-none"></div>

      {/* Navigation */}
      <header className="relative w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between z-10">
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

        <button
          onClick={onGetStarted}
          className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-md shadow-indigo-100 transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
        >
          <span>Portal Sign In</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </header>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 pt-16 pb-20 text-center z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100/60 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
            <span className="text-[10px] sm:text-xs font-semibold text-indigo-700 font-mono tracking-wide uppercase">
              B.Tech Career Guidance Platform for 12th / Intermediate Graduates
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-950 tracking-tight leading-[1.1] font-sans">
            The Cognitive Bridge to Your <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-indigo-900 bg-clip-text text-transparent">
              Engineering Future
            </span>
          </h1>

          <p className="text-slate-600 text-base sm:text-lg font-medium max-w-2xl mx-auto leading-relaxed">
            Choose your B.Tech specialization branch with absolute mathematical objectivity. Understand syllables, solve diagnostic assessments, engage in virtual trials, and get guided by our Gemini-powered career mentor.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onGetStarted}
              className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-2xl shadow-xl shadow-indigo-100 transition-all hover:shadow-indigo-250 active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Map Your Engineering Future</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-755 border border-slate-200 font-semibold text-sm rounded-2xl shadow-sm transition-all text-center"
            >
              Learn More
            </a>
          </div>
        </motion.div>

        {/* Visual Showcase Card mock */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-16 max-w-5xl mx-auto rounded-3xl bg-white border border-slate-200/80 p-4 sm:p-5 shadow-2xl shadow-slate-100 relative overflow-hidden"
        >
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-600"></div>
          <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-left text-white flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">
            <div className="absolute right-[-10%] bottom-[-10%] w-[350px] h-[350px] rounded-full bg-indigo-500/10 blur-3xl pointer-events-none"></div>
            
            <div className="space-y-4 max-w-lg">
              <span className="text-[10px] font-mono tracking-widest text-indigo-400 uppercase font-semibold">
                SYSTEM INTERVIEW REPORT
              </span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                Evaluate logic capability, communication strength, and math preference in real-time.
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-sans font-medium">
                Our diagnostic engine correlates your scores directly with actual CSE, AI, Electronics, EEE, Mechanical, Civil and IT syllabus constraints to prevent year-back failures.
              </p>
            </div>

            <div className="w-full md:w-auto flex-shrink-0 grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 border border-white/15 rounded-xl text-center">
                <span className="block text-xl sm:text-2xl font-extrabold text-indigo-400">98%</span>
                <span className="block text-[10px] text-slate-350 uppercase mt-0.5 font-bold tracking-wider">Clarity Rate</span>
              </div>
              <div className="p-4 bg-white/5 border border-white/15 rounded-xl text-center">
                <span className="block text-xl sm:text-2xl font-extrabold text-indigo-400">20k+</span>
                <span className="block text-[10px] text-slate-355 uppercase mt-0.5 font-bold tracking-wider">Students Guided</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Feature Modules */}
      <section className="bg-white border-y border-slate-200/60 py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
            <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">
              The Nextenti Cognitive Architecture
            </h2>
            <p className="text-slate-650 text-sm font-medium leading-relaxed">
              No generic questionnaires. Nextenti leverages modern AI systems and reality simulations to formulate highly functional academic roadmaps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-slate-50 border border-slate-200/50 hover:border-indigo-200 rounded-2xl p-6 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-5 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-slate-900 tracking-tight">
                Cognitive Aptitude Test
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed font-sans font-medium">
                Solve a 20-30 query assessment analyzing problem-solving speeds, mathematics interest, creativity index, and hardware vs software inclinations.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-slate-50 border border-slate-200/50 hover:border-indigo-200 rounded-2xl p-6 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-5 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-slate-900 tracking-tight">
                Gemini AI Career Mentor
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed font-sans font-medium">
                A customized chat assistant proxying server-side requests safely. Ready to break down engineering syllabi, placement preparation, and industry challenges.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-slate-50 border border-slate-200/50 hover:border-indigo-200 rounded-2xl p-6 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-5 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-slate-900 tracking-tight">
                Department Explorer Repo
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed font-sans font-medium">
                Complete, raw dossiers on 7 engineering branches: CSE, AI/DS, Electronics (ECE), Electrical (EEE), Mechanical, Civil, and Information Technology (IT).
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-slate-50 border border-slate-200/50 hover:border-indigo-200 rounded-2xl p-6 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-5 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-slate-900 tracking-tight">
                B.Tech Reality Simulator
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed font-sans font-medium">
                Simulate your 4-year curriculum cycle. Review projects, placement preparation matrices, and complete real engineering problem simulations dynamically.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-slate-50 border border-slate-200/50 hover:border-indigo-200 rounded-2xl p-6 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-5 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-slate-900 tracking-tight">
                Accurate Roadmap Tailoring
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed font-sans font-medium">
                Recovers targeted developmental directives outlining standard certifications, project concepts, internship timelines, and core interview strategies.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-slate-50 border border-slate-200/50 hover:border-indigo-200 rounded-2xl p-6 transition-all group">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-5 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-slate-900 tracking-tight">
                Comprehensive Admin Console
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed font-sans font-medium">
                Review mock telemetry usage figures, modify branches repository data, and configure cognitive questionnaires directly in real-time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-slate-200 border border-slate-300 rounded text-[10px] font-bold text-slate-600 font-mono tracking-wider uppercase">
              STRATEGIC METHODOLOGY
            </div>
            <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">
              4 Phases to Engineering Mastery
            </h2>
            <p className="text-slate-600 text-sm font-medium leading-relaxed">
              Step-by-step cognitive calibration that translates interests into dynamic industrial futures cleanly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-[2.25rem] left-[10%] right-[10%] h-0.5 bg-dashed border-t border-slate-300 z-0"></div>

            {/* Step 1 */}
            <div className="relative text-center space-y-4 bg-white md:bg-transparent border border-slate-200 md:border-none p-5 rounded-2xl z-10 shadow-sm md:shadow-none">
              <div className="w-11 h-11 rounded-full bg-slate-900 text-white font-mono font-bold flex items-center justify-center mx-auto text-sm border-4 border-slate-50">
                01
              </div>
              <h4 className="font-bold text-slate-900 text-sm tracking-tight">Profile Onboarding</h4>
              <p className="text-slate-500 text-[11px] sm:text-xs leading-relaxed font-medium">
                Define your stream (MPC/BiPC), interests, favorite subjects, and professional career goals.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative text-center space-y-4 bg-white md:bg-transparent border border-slate-200 md:border-none p-5 rounded-2xl z-10 shadow-sm md:shadow-none">
              <div className="w-11 h-11 rounded-full bg-indigo-600 text-white font-mono font-bold flex items-center justify-center mx-auto text-sm border-4 border-slate-50">
                02
              </div>
              <h4 className="font-bold text-slate-900 text-sm tracking-tight">Diagnostic Test</h4>
              <p className="text-slate-500 text-[11px] sm:text-xs leading-relaxed font-medium">
                Attempt 20 trait-based queries measuring mathematical dexterity and logical reasoning thresholds.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative text-center space-y-4 bg-white md:bg-transparent border border-slate-200 md:border-none p-5 rounded-2xl z-10 shadow-sm md:shadow-none">
              <div className="w-11 h-11 rounded-full bg-slate-900 text-white font-mono font-bold flex items-center justify-center mx-auto text-sm border-4 border-slate-50">
                03
              </div>
              <h4 className="font-bold text-slate-900 text-sm tracking-tight">B.Tech Simulator</h4>
              <p className="text-slate-500 text-[11px] sm:text-xs leading-relaxed font-medium">
                Make decisions under virtual college and industry challenges to understand real engineering scenarios.
              </p>
            </div>

            {/* Step 4 */}
            <div className="relative text-center space-y-4 bg-white md:bg-transparent border border-slate-200 md:border-none p-5 rounded-2xl z-10 shadow-sm md:shadow-none">
              <div className="w-11 h-11 rounded-full bg-indigo-600 text-white font-mono font-bold flex items-center justify-center mx-auto text-sm border-4 border-slate-50">
                04
              </div>
              <h4 className="font-bold text-slate-900 text-sm tracking-tight">AI Roadmap Sync</h4>
              <p className="text-slate-500 text-[11px] sm:text-xs leading-relaxed font-medium">
                Obtain a custom milestones progress roadmap verified and dynamic using the AI Career Coach.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-10 bg-gradient-to-b from-white/5 to-transparent pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
            <span className="text-indigo-400 font-mono text-[10px] tracking-widest font-bold uppercase">
              STUDENT SUCCESS STORIES
            </span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Honest Feedback from MPC Graduates
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* T1 */}
            <div className="bg-slate-850/50 border border-white/10 rounded-2xl p-6.5 relative">
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-medium">
                "I was super confused between CSE and ECE. My parents pushed for CSE, but Nextenti's hardware simulator showed I enjoy circuit dynamics a lot more. The assessment matched me with Electronics, and I couldn't be happier with my decision!"
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold text-white uppercase font-mono">
                  AN
                </div>
                <div>
                  <h5 className="font-bold text-xs text-white">Aniket N.</h5>
                  <span className="block text-[10px] text-slate-400 font-medium">B.Tech ECE Student (First Year)</span>
                </div>
              </div>
            </div>

            {/* T2 */}
            <div className="bg-slate-850/50 border border-white/10 rounded-2xl p-6.5 relative">
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-medium">
                "Finding out what engineering entails BEFORE joining saved me a year. The B.Tech Reality Simulator walked me through structural modeling, and I realized Civil is an actual passion of mine. Great AI system guide."
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold text-white uppercase font-mono">
                  PS
                </div>
                <div>
                  <h5 className="font-bold text-xs text-white">Priyanka S.</h5>
                  <span className="block text-[10px] text-slate-400 font-medium">B.Tech Civil Student (First Year)</span>
                </div>
              </div>
            </div>

            {/* T3 */}
            <div className="bg-slate-850/50 border border-white/10 rounded-2xl p-6.5 relative">
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-medium">
                "Nextenti's AI Mentor answered all my annoying questions about placement statistics, syllabus stress, and machine learning depth. It is like having an IIT graduate elder brother guiding me. Highly recommend!"
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold text-white uppercase font-mono">
                  RV
                </div>
                <div>
                  <h5 className="font-bold text-xs text-white">Rohan V.</h5>
                  <span className="block text-[10px] text-slate-400 font-medium">B.Tech AI/DS Student (First Year)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="bg-slate-50 border-t border-slate-200/60 py-24 text-center relative">
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
            Stop Questioning. <br />
            Start Engineering with Clarity.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-medium max-w-xl mx-auto leading-relaxed">
            Create your account today, run the cognitive questionnaire, engage in B.Tech reality checkpoints, and plan your 4-year engineering future with structured confidence.
          </p>
          <div>
            <button
              onClick={onGetStarted}
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-2xl shadow-xl shadow-indigo-100 transition-all hover:shadow-indigo-250 active:scale-95 flex items-center justify-center gap-2 mx-auto cursor-pointer"
            >
              <span>Access NEXTENTI AI Portal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200/80 px-6 py-8 relative">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-medium font-sans">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800">NEXTENTI AI</span>
            <span>&copy; 2026. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <span className="hover:text-slate-600">Privacy Policy</span>
            <span className="hover:text-slate-600">Terms of Portal</span>
            <span className="hover:text-slate-600">Cognitive Metrics Specification</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
