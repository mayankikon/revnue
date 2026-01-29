import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Database, 
  BrainCircuit, 
  UserCheck, 
  Zap, 
  ChevronRight, 
  Activity, 
  Target
} from 'lucide-react';
import ikonLogo from './Ikon Mark.png';

// --- Google Font Import ---
const FontLink = () => (
  <link
    href="https://fonts.googleapis.com/css2?family=Saira:wght@300;400;500;600;700;800;900&display=swap"
    rel="stylesheet"
  />
);

// --- Constants & Updated Copy for Ikon ---
const steps = [
  {
    id: 'signal',
    title: 'The Signal Layer',
    icon: <Database className="w-5 h-5" />,
    description: 'Ingest granular data from DMS, Telephony, Website, and Telematics to feed the Dealer CDP.',
    details: ['DMS Integration', 'Telephony Signals', 'Website Events', 'Telematics Feed'],
    color: 'emerald',
    side: 'left',
    index: 0
  },
  {
    id: 'orchestration',
    title: 'Agentic Orchestration',
    icon: <BrainCircuit className="w-5 h-5" />,
    description: 'Deploy Reasoning & Planning Engines to interpret dealer intent and detect equity or service opportunities.',
    details: ['Reasoning Engines', 'Planning Agents', 'Opportunity Detection'],
    color: 'emerald',
    side: 'left',
    index: 1
  },
  {
    id: 'identity',
    title: 'Identity Graph',
    icon: <UserCheck className="w-5 h-5" />,
    description: 'Match and merge identities to synchronize booking data back to the Dealer CDP and Service Scheduler.',
    details: ['Consumer Identity', 'Vehicle Identity', 'Data Synchronization'],
    color: 'emerald',
    side: 'right',
    index: 2
  },
  {
    id: 'activation',
    title: 'Deterministic Activation',
    icon: <Zap className="w-5 h-5" />,
    description: 'Trigger Agentic Outreach across SMS, Email, and Voice to drive outcomes.',
    details: ['SMS Outreach', 'Email Campaigns', 'Voice Engagement'],
    color: 'emerald',
    side: 'right',
    index: 3
  }
];

// --- Sub-components ---

const IsometricLayer = ({ index, hoverStep, setHoveredId, stepId, hasAnyHover }) => {
  const isDirectlyHovered = hoverStep === index;
  const isFaded = hasAnyHover && !isDirectlyHovered;
  
  return (
    <motion.div
      onMouseEnter={() => setHoveredId(stepId)}
      onMouseLeave={() => setHoveredId(null)}
      initial={{ opacity: 0, y: 50 }}
      animate={{ 
        opacity: isFaded ? 0.25 : 1, 
        y: isDirectlyHovered ? -50 - (index * 60) : 0 - (index * 45),
        rotateX: 60,
        rotateZ: -45,
        scale: isDirectlyHovered ? 1.1 : 1,
        z: isDirectlyHovered ? 80 : 0
      }}
      transition={{ type: 'spring', stiffness: 120, damping: 14 }}
      className={`absolute w-64 h-64 rounded-3xl border shadow-2xl backdrop-blur-md flex items-center justify-center cursor-pointer transition-colors duration-300
        ${isDirectlyHovered 
          ? 'bg-emerald-500/40 border-emerald-300/60 shadow-emerald-500/40' 
          : 'bg-emerald-900/10 border-white/10'}
      `}
      style={{
        transformStyle: 'preserve-3d',
      }}
    >
      <div className="relative w-full h-full p-6 flex flex-col justify-between overflow-hidden">
        <div className="flex justify-between items-start">
           <div className={`w-10 h-10 rounded-xl ${isDirectlyHovered ? 'bg-emerald-400 text-white shadow-lg' : 'bg-emerald-500/20 text-emerald-400'} flex items-center justify-center transition-all`}>
              {index === 0 && <Database size={20} />}
              {index === 1 && <BrainCircuit size={20} />}
              {index === 2 && <UserCheck size={20} />}
              {index === 3 && <Zap size={20} />}
           </div>
           {isDirectlyHovered && (
             <motion.div 
               initial={{ opacity: 0, scale: 0.8 }} 
               animate={{ opacity: 1, scale: 1 }}
               className="bg-white/90 text-emerald-700 px-2 py-1 rounded text-[10px] font-black uppercase"
             >
               Step {index + 1}
             </motion.div>
           )}
        </div>
        
        <AnimatePresence>
          {isDirectlyHovered && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }} 
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-1.5"
            >
              <div className="h-1.5 w-full bg-emerald-300/40 rounded" />
              <div className="h-1.5 w-2/3 bg-emerald-300/40 rounded" />
              <div className="pt-2 flex items-baseline gap-1">
                <span className="text-white font-black text-xl leading-none">
                  {index === 0 ? 'SIGNAL' : index === 1 ? 'AGENT' : index === 2 ? 'IDENTITY' : 'ACTIVATE'}
                </span>
                <Activity size={12} className="text-emerald-300 animate-pulse" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Decorative Grid */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)', backgroundSize: '15px 15px' }} />
      </div>
    </motion.div>
  );
};

const StepCard = ({ step, onHover, onClick, isHovered, isFaded, isSelected }) => {
  return (
    <motion.div
      onMouseEnter={() => onHover(step.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onClick(step.id)}
      whileHover={{ scale: 1.02, x: step.side === 'left' ? 5 : -5 }}
      animate={{ opacity: isFaded ? 0.35 : 1 }}
      transition={{ duration: 0.2 }}
      className={`relative p-6 rounded-2xl border transition-all duration-500 cursor-pointer w-full
        ${isSelected 
          ? 'bg-emerald-600 text-white border-emerald-500 shadow-xl shadow-emerald-600/20' 
          : 'bg-white border-slate-100 shadow-sm hover:border-emerald-200'}
        ${isHovered ? 'ring-2 ring-emerald-500 ring-offset-4' : ''}
      `}
    >
      <div className="flex items-start gap-4 mb-3">
        <div className={`p-2.5 rounded-xl flex-shrink-0 transition-colors ${isSelected ? 'bg-white/20' : 'bg-emerald-50 text-emerald-600'}`}>
          {step.icon}
        </div>
        <div>
          <h3 className="font-extrabold text-lg leading-tight tracking-tight mb-1">{step.title}</h3>
          <p className={`text-sm leading-relaxed ${isSelected ? 'text-emerald-50' : 'text-slate-500'}`}>
            {step.description}
          </p>
        </div>
      </div>
      
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className={`pt-4 mt-2 border-t flex flex-wrap gap-2 ${isSelected ? 'border-white/10' : 'border-slate-50'}`}>
                {step.details.map((detail, i) => (
                  <span key={i} className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${isSelected ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
                    {detail}
                  </span>
                ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function App() {
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const x = (clientX / window.innerWidth - 0.5) * 15;
    const y = (clientY / window.innerHeight - 0.5) * 15;
    setMousePos({ x, y });
  };

  const getStepIndex = (id) => {
    return steps.find(s => s.id === id)?.index ?? null;
  };

  return (
    <div 
      onMouseMove={handleMouseMove}
      className="min-h-screen bg-[#FDFDFD] flex flex-col items-center justify-center pt-0 px-4 pb-4 md:pt-0 md:px-8 md:pb-6 overflow-hidden"
      style={{ fontFamily: "'Saira', sans-serif" }}
    >
      <FontLink />

      {/* Brand Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] bg-emerald-100 rounded-full blur-[140px]" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[600px] h-[600px] bg-emerald-50 rounded-full blur-[140px]" />
      </div>

      <header className="relative z-10 text-center mb-10 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-2"
        >
          <img 
            src={ikonLogo} 
            alt="Ikon Logo" 
            className="w-12 h-auto mx-auto"
          />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 mb-3 bg-emerald-600 text-white rounded-lg text-xs font-black uppercase tracking-widest shadow-lg shadow-emerald-200"
        >
          <span>Deterministic Engagement Layer</span>
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: -10 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-black text-slate-900 mb-2 leading-none italic tracking-tighter whitespace-nowrap"
        >
          IDENTITY + <span className="text-emerald-600">ACTIVATION BRIDGE.</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-slate-500 text-lg max-w-xl mx-auto font-medium"
        >
          Convert 0 and 1st-party signals into real-time, personalized activation across every channel.
        </motion.p>
      </header>

      <main className="relative z-10 w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Step 1 & 2 */}
        <div className="lg:col-span-3 flex flex-col gap-8 order-2 lg:order-1">
          {steps.filter(s => s.side === 'left').map(step => (
            <StepCard 
              key={step.id} 
              step={step} 
              onHover={setHoveredId}
              onClick={setSelectedId}
              isHovered={hoveredId === step.id}
              isFaded={hoveredId !== null && hoveredId !== step.id}
              isSelected={selectedId === step.id}
            />
          ))}
        </div>

        {/* Central 3D Interactive Stack */}
        <div className="lg:col-span-6 h-[350px] md:h-[420px] flex items-center justify-center order-1 lg:order-2">
          <motion.div 
            style={{ 
              perspective: '1200px',
              rotateX: mousePos.y * 0.15,
              rotateY: mousePos.x * 0.15
            }}
            className="relative w-full h-full flex items-center justify-center"
          >
            {/* The Layers are now interactive themselves */}
            {steps.map((step) => (
              <IsometricLayer 
                key={step.id} 
                index={step.index} 
                stepId={step.id}
                hoverStep={getStepIndex(hoveredId)}
                setHoveredId={setHoveredId}
                hasAnyHover={hoveredId !== null}
              />
            ))}

            {/* Pulsing Data Core */}
            <div className="absolute -bottom-10 w-48 h-10 bg-emerald-500/20 blur-3xl rounded-full" />
            
            {/* Connecting Flow Lines */}
            <svg className="absolute w-full h-full pointer-events-none overflow-visible">
                <defs>
                  <linearGradient id="lineGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="transparent" />
                    <stop offset="50%" stopColor="#10b981" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                </defs>
                <motion.path 
                  d="M 50% 120% L 50% -20%" 
                  stroke="url(#lineGrad)" 
                  strokeWidth="2" 
                  fill="none" 
                  animate={{ strokeDashoffset: [0, -100] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                  style={{ strokeDasharray: "10,20" }}
                />
            </svg>
          </motion.div>
        </div>

        {/* Step 3 & 4 */}
        <div className="lg:col-span-3 flex flex-col gap-8 order-3 lg:order-3">
          {steps.filter(s => s.side === 'right').map(step => (
            <StepCard 
              key={step.id} 
              step={step} 
              onHover={setHoveredId}
              onClick={setSelectedId}
              isHovered={hoveredId === step.id}
              isFaded={hoveredId !== null && hoveredId !== step.id}
              isSelected={selectedId === step.id}
            />
          ))}
        </div>
      </main>

      <footer className="relative z-10 mt-2 text-center">
        <div className="flex justify-center">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 25px -5px rgb(16 185 129 / 0.2)' }}
            whileTap={{ scale: 0.95 }}
            className="group px-6 py-3 bg-slate-900 text-white rounded-xl font-bold flex items-center gap-2 transition-all"
          >
            <Target size={16} className="text-emerald-400" />
            <span className="text-sm uppercase tracking-tight">Access Dealer Dashboard</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>
        
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12">
           <div className="text-left">
              <div className="text-3xl font-black text-slate-800 tracking-tighter">2.4M</div>
              <div className="text-[10px] uppercase font-bold text-emerald-600 tracking-widest">Signals Processed</div>
           </div>
           <div className="text-left">
              <div className="text-3xl font-black text-slate-800 tracking-tighter">98%</div>
              <div className="text-[10px] uppercase font-bold text-emerald-600 tracking-widest">Identity Match Rate</div>
           </div>
           <div className="text-left">
              <div className="text-3xl font-black text-slate-800 tracking-tighter">12k</div>
              <div className="text-[10px] uppercase font-bold text-emerald-600 tracking-widest">Active Agents</div>
           </div>
           <div className="text-left">
              <div className="text-3xl font-black text-slate-800 tracking-tighter">&lt;50ms</div>
              <div className="text-[10px] uppercase font-bold text-emerald-600 tracking-widest">Activation Latency</div>
           </div>
        </div>
      </footer>
    </div>
  );
}
