import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Building, 
  Cpu, 
  Zap, 
  Bookmark, 
  Search, 
  ArrowRight,
  TrendingUp,
  Brain,
  Layers,
  Wrench,
  AlertTriangle,
  Lightbulb,
  Check,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CareerExplorerProps {
  initialBranch?: string;
}

interface EngineeringBranch {
  id: string;
  name: string;
  icon: any;
  overview: string;
  subjects: string[];
  skillsRequired: string[];
  careerOpportunities: string[];
  salaryExpectations: string;
  pros: string[];
  cons: string[];
  realWorldChallenges: string[];
  industryDemand: string;
}

export const BRANCH_DATA: Record<string, EngineeringBranch> = {
  "CSE": {
    id: "CSE",
    name: "Computer Science Engineering",
    icon: Cpu,
    overview: "Computer Science Engineering focuses on the theoretical foundations of computation, algorithms, web/app software architectures, systems design, and database structures.",
    subjects: ["Data Structures & Algorithms", "Operating Systems", "Compiler Design", "Database Management Systems (DBMS)", "Computer Networks", "Software Engineering Principles"],
    skillsRequired: ["Algorithmic Logic & Coding (Python, C++, Java)", "Full-Stack Development Web Frameworks", "Systems Analysis & Debugging", "Relational & NoSQL Database architecturing"],
    careerOpportunities: ["Software Development Engineer (SDE)", "Cloud Systems Architect", "Database Administrator", "DevOps Infrastructure Engineer", "Full-Stack Web Architect"],
    salaryExpectations: "₹6,00,000 - ₹28,00,000 per annum (entry to mid-level scale)",
    pros: ["Highest percentage of product campus placements", "High salary multipliers and stock options", "Work from home and hybrid flexibility"],
    cons: ["Sedentary work loops inside fluorescent monitors", "Continuous self-guided retraining to outpace technical obsolescence", "High competition for premium engineering mandates"],
    realWorldChallenges: ["Mitigating active security breaches under live software server stress", "Resolving multi-node server deployment lags under spike user traffic loads", "Migrating monolithic spaghetti-code to decoupled microservices cleanly"],
    industryDemand: "Extremely High (Continuous demand for backend specialists, scalable systems programmers, and systems security technicians)."
  },
  "AIDS": {
    id: "AIDS",
    name: "AI & Data Science",
    icon: Brain,
    overview: "Artificial Intelligence & Data Science translates massive unstructured information into predictive intelligence units using machine learning patterns, deep neural grids, and statistical probability functions.",
    subjects: ["Applied Linear Algebra & Statistics", "Machine Learning Paradigms", "Deep Learning & Neural Networks", "Natural Language Processing (NLP)", "Data Cleansing & ETL pipelines", "Time-Series Predictive Forecasting"],
    skillsRequired: ["Advanced Mathematical modeling & Matrix algebra", "Python AI library familiarity (PyTorch, TensorFlow, Pandas)", "Feature Engineering & Data pre-processing", "Cloud ML Pipeline Deployments"],
    careerOpportunities: ["Machine Learning Engineer", "Data Scientist", "Computer Vision Specialist", "NLP Research Analyst", "Business Intelligence Architect"],
    salaryExpectations: "₹7,500,000 - ₹35,00,000 per annum (specialist premium premium)",
    pros: ["Fastest growing B.Tech engineering department globally", "Highly intellectual workflows involving scientific breakthroughs", "Strong sponsorship allocations across venture networks"],
    cons: ["Very mathematically intensive; requires absolute comfort with abstract calculus", "Heavy reliance on cloud computation budgets", "Ethical complexities and AI alignment debates"],
    realWorldChallenges: ["Optimizing transformer latency weights to run inside memory-bound low-power hardware", "Cleansing noisy, biased, and highly incomplete industrial datasets", "Explaining model reasoning to corporate compliance auditors"],
    industryDemand: "Exponentially High (Urgent enterprise search for engineers who understand weights optimization, dataset fine-tuning, and neural deployment architectures)."
  },
  "ECE": {
    id: "ECE",
    name: "Electronics & Communication",
    icon: Layers,
    overview: "ECE sits perfectly at the intersection of electromagnetic physics and core logical programming, teaching students semiconductor design, VLSI circuitry, and communication networks.",
    subjects: ["Microprocessors & Microcontrollers", "Analog & Digital Circuit Theory", "VLSI Hardware Design (Verilog)", "Digital Signal Processing (DSP)", "Antenna & Wave Propagation", "Embedded System Codes"],
    skillsRequired: ["Circuit Schematic designing (Altium, Eagle)", "Oscilloscopes & logic analyzer diagnostics", "Low-level coding languages (Assembly, Embedded C)", "FPGA programming configurations"],
    careerOpportunities: ["Hardware / VLSI validation Engineer", "Embedded Systems Programmer", "Network Operations Supervisor", "Semiconductor product designer", "IoT solutions Architect"],
    salaryExpectations: "₹5,50,000 - ₹20,00,000 per annum (highly dependent on silicon specialized paths)",
    pros: ["Extremely flexible - eligible for both core hardware labs AND standard software positions", "Direct connection with real-world physical devices", "Essential for high-tech robotics and satellite manufacturing networks"],
    cons: ["Heavier academic theory and laboratory workload than pure CS", "VLSI software tool licenses are highly enterprise-gated", "Longer design calibration cycles before code hits physical components"],
    realWorldChallenges: ["Diagnosing signal interference patterns inside high-frequency PCB board lines", "Fitting complete operating systems into extreme memory-restricted embedded microcontrollers", "Ensuring semiconductor chips do not overheat under multi-threaded processing cycles"],
    industryDemand: "Very High (Semiconductor self-reliance campaigns and EV controller demands are generating a major renaissance for skilled hardware engineers)."
  },
  "EEE": {
    id: "EEE",
    name: "Electrical & Electronics",
    icon: Zap,
    overview: "EEE explores massive power grids, alternative and clean renewable energies, industrial automation, and heavy electrical machines.",
    subjects: ["Electrical Machines & Motor Drives", "Power Systems Analysis", "Control Systems Automation", "High Voltage Transmission Networks", "Power Electronics & Inverters", "Renewable Energy Grid integrations"],
    skillsRequired: ["Power flow modeling and Matlab simulations", "Industrial PLC & SCADA programming controls", "Electrical safety compliance blueprints", "High-voltage switchgear diagnostics"],
    careerOpportunities: ["Power Grid Operations Engineer", "Electrical Systems supervisor", "Renewable Energy Architect", "EV Powertrain validator", "Control Systems Automation Engineer"],
    salaryExpectations: "₹5,00,000 - ₹18,00,000 per annum (strong opportunities inside infrastructural public sectors)",
    pros: ["Evergreen branch with infinite public-sector stability", "Crucial for current EV transitions and smart electrical grid modernizations", "Highly physical, rewarding tangible outcomes on a global scale"],
    cons: ["Requires high mathematics rigors and electromagnetic conceptualizations", "On-site safety protocols are extremely critical", "Lower initial compensation tier compared to software-product startups"],
    realWorldChallenges: ["Preventing massive power grid state synchronizations issues under erratic wind/solar inputs", "Isolating high-voltage leakage sparks inside battery packs during crash loops", "Designing cooling cooling heat sinks for transformers operating under extreme climate ranges"],
    industryDemand: "High (EV powertrains, solar integrations, and smart micro-grid distribution automation are demanding modern EEE designers)."
  },
  "ME": {
    id: "ME",
    name: "Mechanical Engineering",
    icon: Wrench,
    overview: "Mechanical Engineering utilizes the physical laws of kinetic motion, metallurgy, thermodynamics, and energy systems to construct physical moving machines, motors, and aerospace bodies.",
    subjects: ["Thermodynamics & Heat Transfer", "Solid Mechanics & Metallurgy", "Kinematics & Machine Design", "Fluid Mechanics & Turbomachinery", "Computer-Aided Design (CAD/CAM)", "Mechatronics & Robotics design"],
    skillsRequired: ["3D Solid Modeling (SolidWorks, CATIA)", "Finite Element Analysis (FEA / ANSYS)", "CNC Machine tools programming", "Material stress and fatigue calculation metrics"],
    careerOpportunities: ["Automotive Chassis Designer", "Aerospace structural engineer", "HVAC systems surveyor", "Robotics Dynamics scientist", "Product Manufacturing manager"],
    salaryExpectations: "₹4,50,000 - ₹15,00,000 per annum (core heavy scales)",
    pros: ["Direct connection to massive tangible kinetic creations: rockets, supercars, drones", "Extremely wide industrial scope - from defense plants to micro-medical designs", "Permanent foundational evergreen status across civilization"],
    cons: ["Very slow evolution cycles; physical prototyping takes months and months", "Competitive core wages initially; high salaries require intensive specializations", "Can involve noisy/hot factory operations initially"],
    realWorldChallenges: ["Optimizing airplane turbine structural designs to prevent micro-fracturing under temperature shock", "Designing a robotic gear system with absolute zero back-lash friction", "Converting pure mechanical designs to mechatronic sensor controllers safely"],
    industryDemand: "Moderate to High (Specialized design software, robotics mechatronics integration, and automated production processes continue to recruit top designers)."
  },
  "Civil": {
    id: "Civil",
    name: "Civil Engineering",
    icon: Building,
    overview: "Civil Engineering deals with the conceptualization, building, structural analysis, and structural preservation of mega infrastructural projects like suspension bridges, smart highways, dams, airports, and skyscrapers.",
    subjects: ["Structural Design (Steel & Concrete)", "Soil Mechanics & Geotechnical diagnostics", "Fluid Mechanics & Water Resource Systems", "Transportation Network infrastructures", "Construction Planning, Estimation & Costing", "AutoCAD Structural Drafting"],
    skillsRequired: ["Structural analysis software (STAAD Pro, ETABS)", "AutoCAD & Revit architectural drafting", "Geotechnical survey reading formulas", "Estimations, costing, and workforce operations scheduling"],
    careerOpportunities: ["Structural Analyst", "Geotechnical Engineer", "Real Estate Project Manager", "Infrastructure compliance officer", "Urban Planning designer"],
    salaryExpectations: "₹4,00,000 - ₹14,00,000 per annum (strong public-sector and real-estate opportunities)",
    pros: ["Tangible legacy: building physical coordinates that endure for generations and decades", "Massive public construction project opportunities including ports, tunnels, and metros", "Independence: high potential to establish custom consulting real estate firms"],
    cons: ["Very high reliance on outdoor on-site physical coordinates under weather extremes", "Highly litigious and safety critical environment with zero margin for error", "Initial core salary indices are conservative initially"],
    realWorldChallenges: ["Calculating exact soil load stability thresholds for a skyscrapers sitting near seismic faults", "Ensuring standard concrete cures completely without hairline fractures under humid climates", "Coordinating thousands of construction workers alongside materials delivery supply chain lines"],
    industryDemand: "Sustainable (Driven continuously by smart cities, transit metros, highways expansion campaigns, and municipal water upgrades)."
  },
  "IT": {
    id: "IT",
    name: "Information Technology",
    icon: Search,
    overview: "Information Technology focuses on the industrial integration of computing systems, managing cloud network firewalls, storing enterprise data databases, and serving operational software.",
    subjects: ["Web Technology & Scripting", "Cloud Infrastructures (AWS, GCP)", "Information Cryptography & Cybersecurity", "System Administration (Linux OS)", "Enterprise Java & Enterprise Web Systems", "Software Quality Assurance testing"],
    skillsRequired: ["Cloud administration & server provisioning", "Linux shell scripting and task automations", "Network routing and firewall access controls", "API integration and service maintenance"],
    careerOpportunities: ["Cloud Network Administrator", "IT Support Operations Specialist", "Systems Security Officer", "Web Applications Administrator", "Quality Assurance Analyst"],
    salaryExpectations: "₹5,50,000 - ₹22,00,000 per annum (extremely strong demand across massive consultancies)",
    pros: ["Very high recruitment volumes during campus placements", "Closer connection to practical business web systems than abstract computing theories", "Fast pathway to tech managerial roles (IT project leads)"],
    cons: ["Frequent nocturnal on-call rotations to fix server failures", "Often categorized underneath pure software-product builders in terms of code authority", "Less focus on deep low level algorithmic development research"],
    realWorldChallenges: ["Mitigating sudden cloud server routing collapses in the middle of active business operations", "Preventing data breaches across multi-tenant API software architectures", "Synchronizing critical database mirrors across multiple geographical datacenters"],
    industryDemand: "Very High (The transition of global medium-scale businesses to SaaS platforms and cloud operations ensures perpetual demand for IT administrators)."
  }
};

export const CareerExplorer: React.FC<CareerExplorerProps> = ({ initialBranch }) => {
  const { profile, updateFullProfile } = useAuth();
  const [selectedBranchId, setSelectedBranchId] = useState(initialBranch || 'CSE');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const selectedBranch = BRANCH_DATA[selectedBranchId] || BRANCH_DATA.CSE;

  const handleSaveBranch = async () => {
    if (!profile) return;
    
    const saved = profile.savedBranches || [];
    if (saved.includes(selectedBranchId)) {
      // Remove it if already saved
      const updated = saved.filter(b => b !== selectedBranchId);
      await updateFullProfile({ savedBranches: updated });
    } else {
      // Save it
      const updated = [...saved, selectedBranchId];
      await updateFullProfile({ savedBranches: updated });
    }

    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const isBranchSaved = profile?.savedBranches?.includes(selectedBranchId) || false;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Sidebar selection menu */}
      <div className="lg:col-span-1 space-y-2.5">
        <div className="p-4 bg-slate-900 text-white rounded-2xl mb-4 border border-slate-800">
          <span className="text-[10px] uppercase font-bold tracking-widest font-mono text-indigo-400">
            DEPARTMENT SELECTOR
          </span>
          <h4 className="text-sm font-extrabold tracking-tight mt-1">B.Tech Engineering Catalog</h4>
        </div>

        <div className="space-y-1.5">
          {Object.values(BRANCH_DATA).map((branch) => {
            const BranchIcon = branch.icon;
            const isSelected = selectedBranchId === branch.id;
            return (
              <button
                key={branch.id}
                onClick={() => setSelectedBranchId(branch.id)}
                className={`w-full text-left p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-50/20 text-indigo-950 font-semibold shadow-sm'
                    : 'border-slate-250/50 hover:bg-slate-100 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={`p-1.5 rounded-lg flex-shrink-0 ${
                    isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    <BranchIcon className="w-4 h-4" />
                  </span>
                  <span className="text-xs truncate font-bold font-sans">{branch.id} - {branch.name}</span>
                </div>
                <ArrowRight className={`w-3 h-3 text-slate-400 shrink-0 transition-transform ${
                  isSelected ? 'translate-x-0.5 text-indigo-600' : 'opacity-0'
                }`} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Wiki Card */}
      <div className="lg:col-span-3 space-y-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedBranchId}
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.99 }}
            className="bg-white border border-slate-200/80 rounded-3xl shadow-xl shadow-slate-100 p-8 relative"
          >
            {/* Upper Title Sector */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-100 mb-6">
              <div className="flex items-center gap-3.5">
                <span className="p-3 bg-indigo-50 border border-indigo-100/50 rounded-2xl text-indigo-600">
                  {React.createElement(selectedBranch.icon, { className: "w-6 h-6 animate-pulse" })}
                </span>
                <div>
                  <h3 className="font-extrabold text-slate-950 text-2xl tracking-tight leading-none">
                    {selectedBranch.name}
                  </h3>
                  <span className="text-xs font-semibold text-slate-400 block mt-1 uppercase tracking-widest font-mono">
                    Engineering Specialized Branch dossier ({selectedBranch.id})
                  </span>
                </div>
              </div>

              {/* Bookmark Save Branch */}
              <button
                onClick={handleSaveBranch}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                  isBranchSaved
                    ? 'bg-amber-50 border-amber-250 text-amber-700 hover:bg-amber-100'
                    : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-650'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isBranchSaved ? 'fill-amber-500 text-amber-600' : ''}`} />
                <span>{isBranchSaved ? 'Saved to Dashboard' : 'Save Branch'}</span>
              </button>
            </div>

            {/* Overview Section */}
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 border border-slate-200/40 rounded-xl">
                <p className="text-slate-650 text-xs sm:text-sm leading-relaxed font-sans font-medium">
                  {selectedBranch.overview}
                </p>
              </div>

              {/* Statistics Panel */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 border border-slate-200/50 rounded-xl flex items-start gap-3">
                  <TrendingUp className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-sans font-bold text-slate-800 text-xs uppercase tracking-wider font-mono">
                      Global Market Demand Indices
                    </h5>
                    <p className="text-slate-600 text-xs mt-1.5 font-medium leading-relaxed">
                      {selectedBranch.industryDemand}
                    </p>
                  </div>
                </div>

                <div className="p-4 border border-slate-200/50 rounded-xl flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-sans font-bold text-slate-800 text-xs uppercase tracking-wider font-mono">
                      Average Student Salary Scales
                    </h5>
                    <p className="text-slate-600 text-xs mt-1.5 font-medium leading-relaxed">
                      {selectedBranch.salaryExpectations}
                    </p>
                  </div>
                </div>
              </div>

              {/* Major Sub-elements Split (Subjects & Skills) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="space-y-3">
                  <h6 className="font-extrabold text-slate-900 text-sm tracking-tight border-l-4 border-indigo-600 pl-2.5">
                    Primary Year-wise Subjects
                  </h6>
                  <ul className="space-y-2">
                    {selectedBranch.subjects.map((sub, i) => (
                      <li key={i} className="text-slate-600 text-xs font-semibold flex items-center gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200/30">
                        <Check className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h6 className="font-extrabold text-slate-900 text-sm tracking-tight border-l-4 border-indigo-600 pl-2.5">
                    Skills Required of Student
                  </h6>
                  <ul className="space-y-2">
                    {selectedBranch.skillsRequired.map((skill, i) => (
                      <li key={i} className="text-slate-600 text-xs font-semibold flex items-center gap-2 bg-indigo-50/20 p-2.5 rounded-lg border border-indigo-100/30">
                        <Plus className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <hr className="border-slate-100 my-6" />

              {/* Career Opportunities */}
              <div className="space-y-3">
                <h6 className="font-extrabold text-slate-900 text-sm tracking-tight">
                  Typical Industrial Career Pathways
                </h6>
                <div className="flex flex-wrap gap-2">
                  {selectedBranch.careerOpportunities.map((op, i) => (
                    <span key={i} className="px-3 py-1.5 bg-slate-100 border border-slate-200 text-slate-755 text-xs font-semibold rounded-lg">
                      {op}
                    </span>
                  ))}
                </div>
              </div>

              {/* Reality Pros & Cons Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="space-y-3">
                  <h6 className="font-extrabold text-slate-900 text-sm tracking-tight text-emerald-800 flex items-center gap-1.5 uppercase font-mono text-[11px]">
                    <Check className="w-4 h-4 text-emerald-600" />
                    B.Tech Path Positives (The Pros)
                  </h6>
                  <ul className="space-y-2">
                    {selectedBranch.pros.map((p, i) => (
                      <li key={i} className="text-slate-600 text-xs leading-relaxed font-semibold bg-emerald-50/10 border border-emerald-100 p-3 rounded-xl">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h6 className="font-extrabold text-slate-900 text-sm tracking-tight text-red-800 flex items-center gap-1.5 uppercase font-mono text-[11px]">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                    Work Stress Realities (The Cons)
                  </h6>
                  <ul className="space-y-2">
                    {selectedBranch.cons.map((c, i) => (
                      <li key={i} className="text-slate-600 text-xs leading-relaxed font-semibold bg-red-50/10 border border-red-100 p-3 rounded-xl">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Real World Challenges Detailed */}
              <div className="mt-6 pt-4 bg-amber-50/20 border border-amber-100 rounded-2xl p-6 space-y-3">
                <h6 className="font-extrabold text-amber-850 text-xs uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <AlertTriangle className="w-4.5 h-4.5 text-amber-600" />
                  Day-to-day High Stress Workplace Scenarios
                </h6>
                <ul className="space-y-2.5">
                  {selectedBranch.realWorldChallenges.map((ch, i) => (
                    <li key={i} className="text-slate-655 text-xs font-sans font-semibold leading-relaxed flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0 mt-1.5"></span>
                      <span>{ch}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
