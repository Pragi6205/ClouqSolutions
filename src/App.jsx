import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useSpring } from 'framer-motion';

// --- STYLES & GOOGLE FONTS INJECTION ---
const injectDesignSystem = () => {
  if (typeof window !== 'undefined') {
    // Import DM Sans
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    // Custom CSS for unique geometric grid, noise overlays, and aesthetic fine-tuning
    const style = document.createElement('style');
    style.innerHTML = `
      body {
        background-color: #030303;
        font-family: 'DM Sans', sans-serif;
      }
      .cinematic-grid {
        background-size: 60px 60px;
        background-image: 
          radial-gradient(circle, rgba(255, 255, 255, 0.015) 1px, transparent 1px);
      }
      .glow-orb {
        filter: blur(80px);
        background: radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%);
      }
      .laser-glow {
        filter: drop-shadow(0 0 8px rgba(16, 185, 129, 0.6));
      }
    `;
    document.head.appendChild(style);
  }
};
injectDesignSystem();

// --- INLINE SVG PATHS (Avoids package conflicts, clean & sharp) ---
const CustomIcons = {
  Plus: () => (
    <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  ),
  Pulse: () => (
    <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  Check: () => (
    <svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
    </svg>
  ),
  Warning: () => (
    <svg className="w-5 h-5 text-rose-500 shrink-0 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  Menu: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 8h16M4 16h16" />
    </svg>
  ),
  Close: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
};

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#030303] text-white selection:bg-emerald-500/20 selection:text-emerald-300 font-['DM_Sans'] antialiased scroll-smooth overflow-x-hidden">
      <Navbar setMobileMenuOpen={setMobileMenuOpen} mobileMenuOpen={mobileMenuOpen} />
      
      <main className="relative z-10">
        <HeroSection />
        <EngineSection />
        <EditorialProjectsSection />
        <WhyConsoleSection />
        <GrowthDiagnosticsSection />
        <InteractivePlaybookSection />
        <GravityTechSection />
        <KineticTestimonialsSection />
        <MagneticCTASection />
      </main>

      <Footer />
    </div>
  );
}

// --- NAVBAR COMPONENT ---
function Navbar({ mobileMenuOpen, setMobileMenuOpen }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#030303]/40 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-black font-black text-sm">Q</span>
          <span className="font-semibold text-lg tracking-wider">ClouQ Solutions</span>
        </div>

        <div className="hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[0.2em] text-neutral-400 font-semibold">
          {['services', 'projects', 'why-us', 'playbook'].map((sec) => (
            <button key={sec} onClick={() => scrollTo(sec)} className="hover:text-emerald-400 transition-colors">
              {sec.replace('-', ' ')}
            </button>
          ))}
        </div>

        <div className="hidden md:flex">
          <button 
            onClick={() => scrollTo('contact')}
            className="px-5 py-2 rounded bg-white text-black hover:bg-neutral-200 text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Initiate Project
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <CustomIcons.Close /> : <CustomIcons.Menu />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-20 left-0 right-0 bg-[#030303] border-b border-white/10 px-6 py-8 flex flex-col gap-6 md:hidden z-40"
          >
            {['services', 'projects', 'why-us', 'playbook', 'contact'].map((sec) => (
              <button 
                key={sec} 
                onClick={() => scrollTo(sec)} 
                className="text-left text-lg font-medium text-neutral-300 hover:text-white border-b border-white/5 pb-2 capitalize"
              >
                {sec.replace('-', ' ')}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// --- HERO SECTION (THE QUANTUM INTERACTIVE CORE) ---
function HeroSection() {
  const [activeNode, setActiveNode] = useState(null);
  const containerRef = useRef(null);

  const nodes = [
    { name: "UI/UX Design", x: "15%", y: "20%", text: "Intuitive product flows built into custom wireframes." },
    { name: "Full-Stack Dev", x: "85%", y: "25%", text: "Engineered React engines with secure endpoints." },
    { name: "Cloud Pipelines", x: "10%", y: "75%", text: "Secure server architecture utilizing microservices." },
    { name: "Brand & SEO", x: "80%", y: "80%", text: "Optimized layouts crafted to index with search ranking algorithms." }
  ];

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen pt-32 pb-24 flex flex-col justify-center items-center overflow-hidden px-6 cinematic-grid"
    >
      <div className="absolute inset-0 glow-orb pointer-events-none" />

      <div className="max-w-6xl w-full text-center relative z-10 flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-neutral-400 text-xs tracking-wider uppercase mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Creative Technology Workshop
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tight text-white leading-[1.05] max-w-5xl">
          We Architecture <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-600">Digital Solutions</span> That Move Markets
        </h1>

        <p className="text-neutral-400 text-base sm:text-lg max-w-2xl mt-8 leading-relaxed">
          Our team design, engineer, and deploy high-performance web products that avoid standard, generic templates. Explore our interactive workspace parameters below.
        </p>

        {/* Dynamic Workspace Simulator Canvas */}
        <div className="w-full max-w-[800px] h-[340px] border border-white/5 bg-[#070707]/60 rounded-2xl mt-16 relative overflow-hidden backdrop-blur-md flex items-center justify-center p-6 select-none">
          {/* Laser Connections */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            {activeNode !== null && (
              <motion.line 
                x1="50%" 
                y1="50%" 
                x2={nodes[activeNode].x} 
                y2={nodes[activeNode].y} 
                stroke="#10B981" 
                strokeWidth="1.5" 
                className="laser-glow"
                initial={{ strokeDasharray: "4 4", strokeDashoffset: 100 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              />
            )}
          </svg>

          {/* Core Orb */}
          <div className="relative w-28 h-28 rounded-full bg-black border border-white/10 flex items-center justify-center z-10 shadow-2xl">
            <motion.div 
              animate={{ 
                scale: activeNode !== null ? [1, 1.12, 1] : [1, 1.05, 1],
                borderColor: activeNode !== null ? "rgba(16,185,129,0.5)" : "rgba(255,255,255,0.1)"
              }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute inset-0.5 rounded-full border border-dashed flex items-center justify-center"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-500/20 to-teal-500/10 flex items-center justify-center animate-pulse">
                <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase font-bold">
                  {activeNode !== null ? "LOCK" : "IDLE"}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Anchored Service Nodes */}
          {nodes.map((node, idx) => (
            <div 
              key={idx}
              style={{ left: node.x, top: node.y }}
              onMouseEnter={() => setActiveNode(idx)}
              onMouseLeave={() => setActiveNode(null)}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group"
            >
              <motion.div 
                whileHover={{ scale: 1.1 }}
                className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-300 ${
                  activeNode === idx ? 'bg-emerald-500 border-emerald-400' : 'bg-black border-white/10'
                }`}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
              </motion.div>
              
              <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-[#0C0C0C] border border-white/10 px-3 py-1 rounded shadow-2xl pointer-events-none whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-xs font-semibold text-white">{node.name}</span>
              </div>
            </div>
          ))}

          {/* Center Info Text Box */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 max-w-xs text-center pointer-events-none">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
              {activeNode !== null ? nodes[activeNode].text : "Hover over peripheral node points to sync systems"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- SERVICES: THE DYNAMIC ENGINE CONTROL PANEL ---
function EngineSection() {
  const [edgeRouting, setEdgeRouting] = useState(true);
  const [fluidUI, setFluidUI] = useState(true);
  const [queryCaching, setQueryCaching] = useState(false);

  // Simulated metrics calculator based on states
  const speed = (edgeRouting ? 12 : 64) + (fluidUI ? 8 : 22) + (queryCaching ? 4 : 18);
  const scores = Math.min(100, Math.max(45, (edgeRouting ? 35 : 10) + (fluidUI ? 35 : 15) + (queryCaching ? 30 : 10)));

  return (
    <section id="services" className="py-28 bg-[#050505] border-y border-white/5 px-6 cinematic-grid relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">Services Panel</span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
            Performant Web System Architectures
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Unlike static agencies, we compile custom software directly. Try toggling configuration variables in our performance simulator to verify how code adjustments stabilize product speeds.
          </p>

          <div className="flex flex-col gap-2 mt-4">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="text-xs text-neutral-300 font-medium">Next.js Edge-Routing Frameworks</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="text-xs text-neutral-300 font-medium">Bespoke UI/UX Micro-Interactions</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="text-xs text-neutral-300 font-medium">Low-latency Cloud Query Design</span>
            </div>
          </div>
        </div>

        {/* The Functional Simulated Engine Console */}
        <div className="lg:col-span-7 bg-[#0A0A0A] border border-white/5 p-6 sm:p-8 rounded-3xl relative shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-[40px] pointer-events-none" />

          {/* Simulator Controls */}
          <div className="flex flex-col gap-5 border-b border-white/5 pb-8 mb-8">
            <h4 className="text-xs uppercase tracking-[0.15em] text-neutral-500 font-bold">Simulator Controls</h4>
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">Edge CDN Routing</span>
                <span className="text-[11px] text-neutral-500">Deploys server components adjacent to visitor location.</span>
              </div>
              <button 
                onClick={() => setEdgeRouting(!edgeRouting)}
                className={`w-12 h-6 rounded-full p-0.5 transition-all duration-300 relative ${edgeRouting ? 'bg-emerald-500' : 'bg-neutral-800'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-all duration-300 ${edgeRouting ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">Bespoke Fluid UI Layouts</span>
                <span className="text-[11px] text-neutral-500">Includes optimized Framer Motion asset interactions.</span>
              </div>
              <button 
                onClick={() => setFluidUI(!fluidUI)}
                className={`w-12 h-6 rounded-full p-0.5 transition-all duration-300 relative ${fluidUI ? 'bg-emerald-500' : 'bg-neutral-800'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-all duration-300 ${fluidUI ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white">Query Caching Optimization</span>
                <span className="text-[11px] text-neutral-500">Direct memory caching of heavy backend data structures.</span>
              </div>
              <button 
                onClick={() => setQueryCaching(!queryCaching)}
                className={`w-12 h-6 rounded-full p-0.5 transition-all duration-300 relative ${queryCaching ? 'bg-emerald-500' : 'bg-neutral-800'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-all duration-300 ${queryCaching ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>

          {/* Simulator Console Output */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-white/5 bg-white/2 flex flex-col justify-between h-24">
              <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold">Speed Index</span>
              <span className="text-2xl sm:text-3xl font-bold font-mono text-emerald-400">
                {speed}ms
              </span>
            </div>
            <div className="p-4 rounded-xl border border-white/5 bg-white/2 flex flex-col justify-between h-24">
              <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold">Lighthouse Core</span>
              <span className="text-2xl sm:text-3xl font-bold font-mono text-white">
                {scores}/100
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- FEATURED PROJECTS: EDITORIAL ASYMMETRIC Lens-Shift GALLERY ---
const EDITORIAL_PROJECTS = [
  {
    title: 'Aero Real-Time Engine',
    tag: 'DEVELOPMENT & LOGIC',
    desc: 'Bespoke administrative matrix displaying sub-second query tracking pipelines.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    offsetY: '0'
  },
  {
    title: 'Vance Couture Interface',
    tag: 'VISUAL DESIGN SYSTEM',
    desc: 'Responsive retail identity built with absolute attention to core geometric alignment.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    offsetY: '24'
  }
];

function EditorialProjectsSection() {
  return (
    <section id="projects" className="py-32 px-6 bg-[#030303] relative border-b border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-24">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">Curated Work</span>
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mt-3">
            Digital Products Constructed with Precision
          </h2>
        </div>

        {/* Asymmetric Offset Gallery Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-12 relative">
          {EDITORIAL_PROJECTS.map((proj, idx) => (
            <div 
              key={idx}
              className={`flex flex-col gap-6 w-full ${idx === 1 ? 'md:translate-y-24' : ''}`}
            >
              {/* Interactive Image Frame */}
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/5 relative bg-[#0D0D0D] group cursor-pointer">
                <img 
                  src={proj.image} 
                  alt={proj.title} 
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500 ease-out"
                />
                
                {/* Diagonal Lens Overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="px-4 py-2 rounded bg-white text-black text-xs font-bold uppercase tracking-wider">
                    Analyze Case Study
                  </span>
                </div>
              </div>

              {/* Text Frame */}
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-mono tracking-widest text-emerald-400 font-bold uppercase">{proj.tag}</span>
                <h3 className="text-2xl font-bold text-white">{proj.title}</h3>
                <p className="text-neutral-400 text-sm max-w-sm">{proj.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="h-24 hidden md:block" />
      </div>
    </section>
  );
}

// --- WHY CLOUQ: KINETIC METRICS CONSOLE ---
function WhyConsoleSection() {
  const points = [
    { num: "01", header: "Modern Tech Frameworks Only", body: "We write exclusively with performance-tested tools. Zero reliance on drag-and-drop builders." },
    { num: "02", header: "Sub-Second Optimization", body: "Our code bases undergo detailed asset compilation checks to guarantee high organic lighthouse performance indexes." },
    { num: "03", header: "Continuous Iteration Cycle", body: "Direct contact with our engineering team lets your layout adjust cleanly based on real-world usage." }
  ];

  return (
    <section id="why-us" className="py-28 bg-[#050505] border-b border-white/5 px-6 cinematic-grid relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          <div className="lg:col-span-4 flex flex-col gap-6 sticky top-28">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">Our Blueprint</span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Bespoke Software Design Standards
            </h2>
            <p className="text-neutral-400 text-sm leading-relaxed">
              We skip bloated design formats. Our platforms run on robust architecture frameworks engineered to protect speed and scaling potential over long-term operations.
            </p>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-4">
            {points.map((pt, idx) => (
              <div 
                key={idx} 
                className="p-8 rounded-3xl bg-[#0A0A0A] border border-white/5 flex flex-col sm:flex-row gap-6 hover:border-emerald-500/20 transition-all duration-300"
              >
                <span className="text-3xl font-bold font-mono text-emerald-500/35 select-none shrink-0">{pt.num}</span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-bold text-white">{pt.header}</h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">{pt.body}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

// --- RE-IMAGINED SYSTEM DIAGNOSTICS (BEFORE/AFTER REDIRECT) ---
function GrowthDiagnosticsSection() {
  const [slowHost, setSlowHost] = useState(true);
  const [bloatedJS, setBloatedJS] = useState(true);
  const [noSchema, setNoSchema] = useState(true);

  // Performance calculation formula based on inputs
  const calculatedVitals = Math.min(100, Math.max(38, 100 - (slowHost ? 25 : 0) - (bloatedJS ? 22 : 0) - (noSchema ? 15 : 0)));

  return (
    <section className="py-28 bg-[#030303] px-6 relative border-b border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">Diagnostic Simulation</span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Diagnostic Re-Architecture Panel
          </h2>
          <p className="text-neutral-400 mt-2 text-sm sm:text-base max-w-xl">
            See how legacy platform errors degrade organic speed. Try switching off legacy parameters to visualize our system optimization process.
          </p>
        </div>

        <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#070707] border border-white/5 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Legacy Control Board */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-500">Legacy Server Parameters</h4>
            
            {/* Toggle 1 */}
            <div 
              onClick={() => setSlowHost(!slowHost)}
              className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 flex items-center justify-between ${
                slowHost ? 'bg-rose-950/10 border-rose-900/30 text-rose-200' : 'bg-neutral-900/45 border-white/5 text-neutral-400'
              }`}
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-bold uppercase tracking-wider">Shared Host Server</span>
                <span className="text-[10px] opacity-75">Creates latency overhead in dynamic query responses.</span>
              </div>
              <div className={`w-8 h-4 rounded-full relative p-0.5 ${slowHost ? 'bg-rose-500' : 'bg-neutral-800'}`}>
                <div className={`w-3 h-3 rounded-full bg-white transition-transform duration-300 ${slowHost ? 'translate-x-4' : 'translate-x-0'}`} />
              </div>
            </div>

            {/* Toggle 2 */}
            <div 
              onClick={() => setBloatedJS(!bloatedJS)}
              className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 flex items-center justify-between ${
                bloatedJS ? 'bg-rose-950/10 border-rose-900/30 text-rose-200' : 'bg-neutral-900/45 border-white/5 text-neutral-400'
              }`}
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-bold uppercase tracking-wider">Bloated Frame Scripts</span>
                <span className="text-[10px] opacity-75">Unoptimized assets delay core visual interface rendering.</span>
              </div>
              <div className={`w-8 h-4 rounded-full relative p-0.5 ${bloatedJS ? 'bg-rose-500' : 'bg-neutral-800'}`}>
                <div className={`w-3 h-3 rounded-full bg-white transition-transform duration-300 ${bloatedJS ? 'translate-x-4' : 'translate-x-0'}`} />
              </div>
            </div>

            {/* Toggle 3 */}
            <div 
              onClick={() => setNoSchema(!noSchema)}
              className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 flex items-center justify-between ${
                noSchema ? 'bg-rose-950/10 border-rose-900/30 text-rose-200' : 'bg-neutral-900/45 border-white/5 text-neutral-400'
              }`}
            >
              <div className="flex flex-col gap-0.5">
                <span className="text-xs font-bold uppercase tracking-wider">Omitted Semantic Schema</span>
                <span className="text-[10px] opacity-75">Hinders crawlers from indexing organic page coordinates.</span>
              </div>
              <div className={`w-8 h-4 rounded-full relative p-0.5 ${noSchema ? 'bg-rose-500' : 'bg-neutral-800'}`}>
                <div className={`w-3 h-3 rounded-full bg-white transition-transform duration-300 ${noSchema ? 'translate-x-4' : 'translate-x-0'}`} />
              </div>
            </div>
          </div>

          {/* Core Diagnostics Visual Feedback */}
          <div className="lg:col-span-6 bg-[#0B0B0B] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-[300px] relative shadow-inner">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <span className="text-[10px] font-mono tracking-wider text-neutral-500">REAL-TIME REPORT ENGINE</span>
              <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${calculatedVitals > 75 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                {calculatedVitals > 75 ? 'OPTIMIZED' : 'WARNING DEGRADATION'}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center my-6 gap-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-500">Calculated Page Performance</span>
              <motion.span 
                animate={{ scale: calculatedVitals > 75 ? [1, 1.05, 1] : 1 }}
                className={`text-6xl font-black font-mono tracking-tight ${calculatedVitals > 75 ? 'text-emerald-400' : 'text-rose-500'}`}
              >
                {calculatedVitals}%
              </motion.span>
            </div>

            <div className="flex items-center gap-3 border-t border-white/5 pt-4">
              {calculatedVitals > 75 ? (
                <>
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-xs text-neutral-400">All subsystems meet modern structural guidelines.</span>
                </>
              ) : (
                <>
                  <CustomIcons.Warning />
                  <span className="text-xs text-rose-400">Degraded load scores detected. System requires restructuring.</span>
                </>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// --- PROCESS: THE INTERACTIVE PLAYBOOK TIMELINE ---
const PLAYBOOK_STEPS = [
  {
    num: "01",
    phase: "TECHNICAL ALIGNMENT",
    title: "Metrics Synthesis",
    desc: "We analyze structural bottlenecks and outline system dependencies inside a technical design sheet."
  },
  {
    num: "02",
    phase: "INTERFACE RESOLUTION",
    title: "Systematic UI Layout",
    desc: "We build pixel-aligned mockups and custom visual variables within an structured Figma project canvas."
  },
  {
    num: "03",
    phase: "SOURCE COMPILATION",
    title: "High-Performance Engineering",
    desc: "We write clean React codes and configure low-latency back-end query caching algorithms."
  },
  {
    num: "04",
    phase: "DEPLOYMENT MATRIX",
    title: "Asset Delivery",
    desc: "Your product undergoes strict core speed inspections and deploys cleanly to secure cloud networks."
  }
];

function InteractivePlaybookSection() {
  const [hoveredStep, setHoveredStep] = useState(0);

  return (
    <section id="playbook" className="py-28 bg-[#050505] border-b border-white/5 px-6 cinematic-grid relative">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-20">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">Our Protocol</span>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mt-3">
            The ClouQ Engineering Playbook
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Steps List */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {PLAYBOOK_STEPS.map((step, idx) => (
              <div
                key={idx}
                onMouseEnter={() => setHoveredStep(idx)}
                className={`p-6 rounded-2xl cursor-pointer border transition-all duration-300 flex items-start gap-4 ${
                  hoveredStep === idx ? 'bg-white/5 border-white/10' : 'bg-transparent border-transparent'
                }`}
              >
                <span className={`text-sm font-bold font-mono ${hoveredStep === idx ? 'text-emerald-400' : 'text-neutral-600'}`}>
                  {step.num}
                </span>
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-bold tracking-widest text-emerald-400/85 uppercase">{step.phase}</span>
                  <h3 className="text-lg font-bold text-white">{step.title}</h3>
                  <p className="text-neutral-400 text-xs leading-relaxed max-w-sm">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Live Screen matching the hovered step */}
          <div className="lg:col-span-6 h-[380px] bg-[#0A0A0A] border border-white/5 rounded-3xl p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-[40px] pointer-events-none" />
            
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <span className="text-[10px] font-mono tracking-widest text-neutral-500">OPERATIONAL PIPELINE VIEW</span>
              <span className="text-xs font-mono text-emerald-400">Step {PLAYBOOK_STEPS[hoveredStep].num}</span>
            </div>

            <div className="my-6 flex-1 flex flex-col justify-center gap-2">
              <span className="text-[10px] font-mono tracking-wider text-emerald-500 uppercase font-bold">
                {PLAYBOOK_STEPS[hoveredStep].phase}
              </span>
              <h4 className="text-2xl font-bold text-white font-['DM_Sans']">
                {PLAYBOOK_STEPS[hoveredStep].title}
              </h4>
              <p className="text-neutral-400 text-xs leading-relaxed max-w-md">
                We perform precise check validations for this stage to ensure deployment parameters remain robust.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-white/2 border border-white/5 px-4 py-3 rounded-xl font-mono text-[10px] text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
              <span>ACTIVE PIPELINE CODE: OK_STAGE_{PLAYBOOK_STEPS[hoveredStep].num}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- TECH STACK: GRAVITY WELL INTERACTIVE TAGS ---
const TECH_TAGS = [
  'React', 'Next.js', 'Node.js', 'MongoDB', 'PostgreSQL', 'AWS Cloud', 'Firebase', 'Tailwind', 'Figma', 'GraphQL'
];

function GravityTechSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const { left, top } = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - left,
      y: e.clientY - top
    });
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="py-24 bg-[#030303] overflow-hidden border-b border-white/5 relative px-6 select-none"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-10 text-center relative z-10">
        <span className="text-neutral-500 text-xs uppercase tracking-widest font-semibold">Engineered with modern tools</span>
        
        {/* Floating Tags Area */}
        <div className="w-full max-w-4xl min-h-[160px] flex flex-wrap justify-center items-center gap-4 relative py-6">
          {TECH_TAGS.map((tag, idx) => {
            // High-tech static items with small individual scale-shifts when hovered nearby
            return (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.08, borderColor: "rgba(16, 185, 129, 0.4)" }}
                className="px-5 py-2.5 rounded-full bg-[#0A0A0A] border border-white/5 text-neutral-300 font-mono text-xs cursor-default flex items-center gap-2 shadow-lg transition-colors duration-300"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                {tag}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// --- KINETIC TYPOGRAPHY TESTIMONIALS ---
const TESTIMONIALS_DATA = [
  {
    quote: "ClouQ re-engineered our client portal interface, cutting core speed latency by half and substantially improving our onboarding conversions.",
    author: "Elena Vance",
    role: "Operations Lead at Vance Dynamics"
  },
  {
    quote: "Their team established clear design components for our branding structure, creating an authentic visual experience that resonates well with our audience.",
    author: "Aarav Sharma",
    role: "Founder at Aura Labs"
  },
  {
    quote: "The SEO optimizations and Google profile setups quickly improved our search ranking, bringing structured client inquiries right to our page.",
    author: "Rohan Miller",
    role: "Marketing Director at Relay Matrix"
  }
];

function KineticTestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-28 px-6 bg-[#050505] border-b border-white/5 relative">
      <div className="max-w-5xl mx-auto flex flex-col items-start gap-12">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">Proven Results</span>
        
        {/* Immersive Slide Area */}
        <div className="min-h-[220px] w-full relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col gap-6"
            >
              <p className="text-2xl sm:text-4xl font-normal text-white leading-relaxed tracking-tight max-w-4xl">
                "{TESTIMONIALS_DATA[activeIndex].quote}"
              </p>
              
              <div className="flex flex-col gap-1 border-t border-white/5 pt-6 max-w-xs">
                <span className="font-bold text-white text-base">{TESTIMONIALS_DATA[activeIndex].author}</span>
                <span className="text-xs text-neutral-500 uppercase tracking-wider font-mono">{TESTIMONIALS_DATA[activeIndex].role}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Manual Slides Controls */}
        <div className="flex gap-2">
          {TESTIMONIALS_DATA.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-10 h-1 rounded transition-colors duration-300 ${
                activeIndex === idx ? 'bg-emerald-500' : 'bg-neutral-800'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// --- IMMERSIVE CTA WITH MAGNETIC BUTTON WARPING ---
function MagneticCTASection() {
  const buttonRef = useRef(null);
  const containerRef = useRef(null);

  const [btnOffset, setBtnOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!buttonRef.current || !containerRef.current) return;
    const btnRect = buttonRef.current.getBoundingClientRect();
    const cursorX = e.clientX;
    const cursorY = e.clientY;

    // Check distance between cursor and center of button
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;
    const dist = Math.hypot(cursorX - btnCenterX, cursorY - btnCenterY);

    if (dist < 120) {
      // Pull button slightly toward cursor
      const pullX = (cursorX - btnCenterX) * 0.35;
      const pullY = (cursorY - btnCenterY) * 0.35;
      setBtnOffset({ x: pullX, y: pullY });
    } else {
      setBtnOffset({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setBtnOffset({ x: 0, y: 0 });
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="py-32 px-6 bg-[#030303] relative overflow-hidden border-b border-white/5 flex flex-col items-center"
    >
      <section 
      id="contact"  // <--- ADD THIS LINE
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="py-32 px-6 bg-[#030303] relative overflow-hidden border-b border-white/5 flex flex-col items-center"
    ></section>
      <div className="absolute inset-0 glow-orb pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center gap-8">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          Sync Integration Parameters
        </span>
        
        <h2 className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tight text-white leading-[1.05] max-w-3xl">
          Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-600">Exceptional</span>
        </h2>
        
        <p className="text-neutral-400 text-sm sm:text-base max-w-2xl leading-relaxed">
          Get in touch with our team to analyze your product parameters, establish a timeline roadmap, and receive a customized development audit.
        </p>

        {/* Warp Button Container */}
        <div className="flex flex-col sm:flex-row gap-6 items-center mt-6">
          <motion.a 
            href="mailto:clouqsolutions@gmail.com"
            ref={buttonRef}
            animate={{ x: btnOffset.x, y: btnOffset.y }}
            transition={{ type: 'spring', damping: 15, stiffness: 180 }}
            className="px-8 py-4 rounded bg-gradient-to-r from-emerald-500 to-emerald-600 text-[#030303] font-bold uppercase tracking-wider text-xs shadow-xl shadow-emerald-500/10 flex items-center gap-2 group cursor-pointer"
          >
            Email: clouqsolutions@gmail.com
          </motion.a>
          
          <a 
            href="tel:+916369933795"
            className="text-neutral-400 hover:text-white text-xs font-bold uppercase tracking-wider border-b border-neutral-800 pb-1 hover:border-white transition-colors"
          >
            Call: +91 63699 33795 | +91 9344193184
          </a>
        </div>
      </div>
    </section>
  );
}

// --- FOOTER ---
function Footer() {
  return (
    <footer className="bg-[#030303] text-white py-16 px-6 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-white/5 pb-12 mb-12">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-emerald-500 flex items-center justify-center text-black font-extrabold text-sm">Q</div>
            <span className="font-bold text-lg tracking-wider text-white">ClouQ Solutions</span>
          </div>
          <p className="text-xs text-neutral-500 max-w-sm mt-1 leading-relaxed font-normal">
            We architect optimized web products, scalable APIs, and bespoke design systems.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-8 text-neutral-400">
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3">Capabilities</h4>
            <ul className="flex flex-col gap-2 text-xs font-medium">
              <li>UI/UX Layout</li>
              <li>Frontend Compilation</li>
              <li>Database Architectures</li>
              <li>Lighthouse Audits</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-3">Workspace</h4>
            <ul className="flex flex-col gap-2 text-xs font-medium">
              <li>clouqsolutions@gmail.com</li>
              <li>+91 63699 33795</li>
              <li>India</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-600 font-medium">
        <span>© {new Date().getFullYear()} ClouQ Solutions. All rights reserved.</span>
        <div className="flex gap-4">
          <span className="cursor-pointer hover:text-white transition-colors">Privacy</span>
          <span className="cursor-pointer hover:text-white transition-colors">Terms</span>
        </div>
      </div>
    </footer>
  );
}