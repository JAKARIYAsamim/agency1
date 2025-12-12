import React, { useRef, useEffect, useState } from 'react';
import SectionHeader from './SectionHeader';
import { ArrowUpRight, ArrowRight, Lock, Unlock, MapPin, Database } from 'lucide-react';
import GreekPattern from './GreekPattern';

// --- 3D Parallax Project Card Component ---
const ProjectCard = ({ project }: { project: any }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate rotation (Max tilt ~6 degrees for solid feel)
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;

    cardRef.current.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <div 
        className="group relative min-w-[85vw] md:min-w-[70vw] h-[70vh] md:h-[80vh] mx-8 md:mx-16 flex-shrink-0 cursor-pointer perspective-container z-10"
        style={{ perspective: '1500px' }}
    >
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="w-full h-full relative transition-transform duration-300 ease-out will-change-transform"
            style={{ transformStyle: 'preserve-3d' }}
        >
            {/* LAYER 0: Ambient Backlight */}
            <div 
                className="absolute inset-8 bg-myth-gold/20 blur-[80px] rounded-[40px] opacity-0 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none"
                style={{ transform: 'translateZ(-80px)' }}
            ></div>

            {/* LAYER 1: The Main Tablet Structure (Split Layout) */}
            <div 
                className="absolute inset-0 bg-[#0a0a0b] border border-myth-gold/20 shadow-2xl flex overflow-hidden rounded-[4px]"
                style={{ transform: 'translateZ(0px)' }}
            >
                {/* --- Left Column: Matte Control Panel --- */}
                <div className="w-[20%] md:w-[15%] h-full bg-[#050505] border-r border-myth-gold/10 relative z-10 flex flex-col justify-between py-8 items-center overflow-hidden">
                    {/* Top ID */}
                    <div className="flex flex-col items-center gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                        <span className="h-8 w-px bg-myth-gold"></span>
                        <span className="font-mono text-myth-gold text-[10px] tracking-widest">{project.id}</span>
                    </div>

                    {/* Vertical Watermark Title */}
                    <div className="flex-1 flex items-center justify-center opacity-20 group-hover:opacity-30 transition-opacity">
                        <h2 className="[writing-mode:vertical-rl] rotate-180 font-cinzel font-black text-6xl md:text-8xl text-white tracking-[0.1em] whitespace-nowrap select-none">
                            {project.name}
                        </h2>
                    </div>

                    {/* Bottom Indicator */}
                    <div className="w-full px-4">
                        <div className="w-full aspect-square border border-myth-gold/10 rounded-full flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-myth-gold rounded-full animate-pulse"></div>
                        </div>
                    </div>
                </div>

                {/* --- Right Column: The Viewport --- */}
                <div className="flex-1 relative h-full overflow-hidden bg-black">
                    {/* Image with Filters */}
                    <div className="absolute inset-0 transition-all duration-[1.5s] ease-out group-hover:scale-105 group-hover:grayscale-0 grayscale brightness-[0.4] contrast-125">
                        <img 
                            src={project.image} 
                            alt={project.name} 
                            className="w-full h-full object-cover"
                        />
                        {/* Scanlines */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,20,0)_50%,rgba(0,0,0,0.4)_50%)] bg-[length:100%_4px] opacity-20 pointer-events-none"></div>
                        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/20 to-[#050505] opacity-80"></div>
                    </div>

                    {/* Overlay Tech Grid (Right Side) */}
                    <div className="absolute top-8 right-8 flex flex-col items-end gap-1 opacity-60">
                         <div className="flex items-center gap-2 font-mono text-[9px] text-myth-gold/80 tracking-widest">
                             <MapPin className="w-3 h-3" />
                             <span>SECTOR {project.id}</span>
                         </div>
                         <div className="flex items-center gap-2 font-mono text-[9px] text-myth-gold/50 tracking-widest">
                             <Database className="w-3 h-3" />
                             <span>{Math.floor(Math.random() * 900) + 100} TB</span>
                         </div>
                    </div>
                </div>
            </div>

            {/* LAYER 2: Floating Info Console (The Glass Card) */}
            <div 
                className="absolute top-1/2 left-[10%] md:left-[12%] -translate-y-1/2 w-[80%] md:w-[45%] bg-myth-black/95 backdrop-blur-xl border border-myth-gold/30 p-8 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.8)] flex flex-col gap-6 group-hover:border-myth-gold/60 transition-colors duration-500"
                style={{ transform: 'translateZ(50px)' }}
            >
                {/* Decorative Pattern Top */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-myth-gold via-myth-red to-transparent opacity-50"></div>
                
                {/* Header Info */}
                <div className="flex justify-between items-start">
                    <span className="font-mono text-myth-gold text-xs tracking-[0.2em] uppercase border border-myth-gold/20 px-2 py-1 bg-myth-gold/5">
                        {project.role}
                    </span>
                    <GreekPattern className="w-24 h-2 text-myth-gold/20" />
                </div>

                {/* Main Title */}
                <div>
                    <h3 className="font-cinzel text-3xl md:text-5xl text-myth-cream leading-[0.9] mb-2">
                        {project.fullName.split(' ')[0]} <br/>
                        <span className="text-myth-gold">{project.fullName.split(' ').slice(1).join(' ')}</span>
                    </h3>
                </div>

                {/* Description */}
                <p className="font-cormorant text-lg text-myth-cream/70 italic leading-relaxed border-l-2 border-myth-gold/20 pl-4">
                    "{project.description}"
                </p>

                {/* Action Row */}
                <div className="pt-4 flex items-center justify-between border-t border-white/5 mt-auto">
                    <div className="flex gap-1">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="w-1.5 h-1.5 bg-myth-gold/40 rounded-full"></div>
                        ))}
                    </div>
                    <button className="group/btn flex items-center gap-3 text-myth-gold hover:text-white transition-colors">
                        <span className="font-cinzel text-sm tracking-[0.2em] font-bold">INITIALIZE</span>
                        <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                    </button>
                </div>

                {/* Corner Accents */}
                <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-myth-gold"></div>
                <div className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-myth-gold"></div>
            </div>

            {/* LAYER 3: Decorative Connectors (Lines) */}
            <div className="absolute inset-0 pointer-events-none" style={{ transform: 'translateZ(20px)' }}>
                {/* Horizontal line from sidebar to glass card */}
                <div className="absolute top-1/2 left-[5%] md:left-[7.5%] w-[5%] md:w-[4.5%] h-px bg-myth-gold/30"></div>
                <div className="absolute top-1/2 left-[5%] md:left-[7.5%] w-1 h-1 bg-myth-gold rounded-full -translate-y-1/2 shadow-[0_0_10px_#d4af37]"></div>
            </div>

            {/* LAYER 4: Holographic Floating Elements (HUD) */}
            <div className="absolute bottom-12 right-12 pointer-events-none" style={{ transform: 'translateZ(40px)' }}>
                 <div className="flex flex-col items-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="h-px w-24 bg-gradient-to-r from-transparent to-myth-gold"></div>
                    <span className="font-mono text-[9px] text-myth-gold tracking-widest">SYSTEM STATUS: ONLINE</span>
                 </div>
            </div>

        </div>
    </div>
  );
};

// --- Main Projects Section ---
const Projects: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);

  const projects = [
    {
      id: "01",
      name: "HELIOS",
      fullName: "HELIOS DASHBOARD",
      role: "Fintech Platform",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
      description: "Real-time solar analytics"
    },
    {
      id: "02",
      name: "ORACLE",
      fullName: "ORACLE ANALYTICS",
      role: "AI Interface",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
      description: "Predictive modeling engine"
    },
    {
      id: "03",
      name: "KRONOS",
      fullName: "KRONOS LOGISTICS",
      role: "Global Shipping",
      image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=2574&auto=format&fit=crop",
      description: "Supply chain immutable ledger"
    },
    {
      id: "04",
      name: "ATLAS",
      fullName: "ATLAS MAPPING",
      role: "Geo-Spatial Data",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
      description: "World-scale terrain generation"
    }
  ];

  useEffect(() => {
    // Scroll Progress Logic
    const handleScroll = () => {
      if (!containerRef.current || !trackRef.current) return;
      
      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      const totalScrollDistance = container.offsetHeight - viewportHeight;
      const scrolled = -rect.top;
      
      let p = scrolled / totalScrollDistance;
      p = Math.max(0, Math.min(1, p));
      
      setProgress(p);

      // Trigger reveal only when section is fully docked at top (rect.top <= small buffer)
      if (rect.top <= 10) {
        setIsRevealed(true);
      } else {
        setIsRevealed(false);
      }

      if (trackRef.current) {
         const trackWidth = trackRef.current.scrollWidth;
         const viewportWidth = window.innerWidth;
         const maxTranslate = trackWidth - viewportWidth;
         trackRef.current.style.transform = `translateX(-${p * maxTranslate}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Init
    return () => {
        window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <section 
        ref={containerRef} 
        className="relative h-[500vh] bg-myth-black z-10"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center bg-myth-black">
          
          {/* --- CINEMATIC REVEAL GATES --- */}
          <div className={`absolute inset-0 z-50 pointer-events-none flex items-center justify-center transition-all duration-1000 ${isRevealed ? 'bg-transparent' : 'bg-myth-black'}`}>
              
              {/* Left Gate Panel */}
              <div className={`absolute top-0 left-0 w-1/2 h-full bg-[#050505] border-r border-myth-gold/20 flex items-center justify-end pr-12 transition-transform duration-[1.5s] ease-[cubic-bezier(0.83,0,0.17,1)] z-20 ${isRevealed ? '-translate-x-full' : 'translate-x-0'}`}>
                  <div className="flex flex-col items-end gap-2 opacity-40">
                      <div className="w-12 h-px bg-myth-gold"></div>
                      <span className="font-mono text-[10px] text-myth-gold tracking-[0.4em] text-right">SECTOR<br/>LOCKED</span>
                      <div className="w-12 h-px bg-myth-gold"></div>
                  </div>
              </div>

              {/* Right Gate Panel */}
              <div className={`absolute top-0 right-0 w-1/2 h-full bg-[#050505] border-l border-myth-gold/20 flex items-center justify-start pl-12 transition-transform duration-[1.5s] ease-[cubic-bezier(0.83,0,0.17,1)] z-20 ${isRevealed ? 'translate-x-full' : 'translate-x-0'}`}>
                  <div className="flex flex-col items-start gap-2 opacity-40">
                      <div className="w-12 h-px bg-myth-gold"></div>
                      <span className="font-mono text-[10px] text-myth-gold tracking-[0.4em] text-left">ACCESS<br/>DENIED</span>
                      <div className="w-12 h-px bg-myth-gold"></div>
                  </div>
              </div>

              {/* Center Seal / Lock Animation */}
              <div className={`relative z-30 transition-all duration-700 ease-in-out ${isRevealed ? 'opacity-0 scale-150 blur-sm delay-200' : 'opacity-100 scale-100 blur-0'}`}>
                  <div className="w-32 h-32 rounded-full border border-myth-gold/30 bg-myth-black flex items-center justify-center relative shadow-[0_0_50px_rgba(212,175,55,0.1)]">
                      {/* Rotating inner rings */}
                      <div className="absolute inset-2 border border-dashed border-myth-gold/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
                      <div className="absolute inset-6 border border-myth-gold/20 rounded-full animate-[spin_6s_linear_infinite_reverse]"></div>
                      
                      {/* Lock Icon */}
                      <div className="relative">
                          {isRevealed ? (
                              <Unlock className="w-8 h-8 text-myth-gold animate-ping" />
                          ) : (
                              <Lock className="w-8 h-8 text-myth-gold/60" />
                          )}
                      </div>
                  </div>
                  {/* Vertical Beam */}
                  <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] bg-myth-gold shadow-[0_0_30px_#d4af37] transition-all duration-500 ${isRevealed ? 'h-[100vh] opacity-0' : 'h-0 opacity-100'}`}></div>
              </div>

          </div>


          {/* Background Texture for the whole section */}
          <div className="absolute inset-0 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.03] pointer-events-none"></div>

          {/* The Horizontal Track */}
          <div 
            ref={trackRef}
            className={`flex items-center h-full will-change-transform ease-linear pl-[10vw] transition-opacity duration-1000 delay-500 ${isRevealed ? 'opacity-100' : 'opacity-0'}`}
          >
              
              {/* --- SLIDE 1: INTRO TITLE --- */}
              <div className="min-w-[90vw] md:min-w-[40vw] flex flex-col justify-center pr-24 relative">
                  <SectionHeader subtitle="The Great Works" title="MONUMENTS" align="left" />
                  <p className="font-cormorant text-xl text-myth-cream/70 max-w-md mt-[-2rem] leading-relaxed">
                      Behold the artifacts of our era. Each project is a temple of logic and beauty, constructed with the precision of the ancients and the technology of tomorrow.
                  </p>
                  
                  {/* Decorative big number */}
                  <div className="absolute -left-20 top-0 text-[20rem] font-cinzel font-black text-myth-gold/5 leading-none -z-10 select-none">
                      IV
                  </div>
              </div>

              {/* --- SLIDE 2...N: PROJECTS (Now using 3D Cards) --- */}
              {projects.map((project, idx) => (
                <ProjectCard key={idx} project={project} />
              ))}

              {/* --- SLIDE END: CTA --- */}
              <div className="min-w-[50vw] md:min-w-[30vw] h-[80vh] flex flex-col justify-center items-start pl-12 pr-[10vw]">
                    <h3 className="font-cinzel text-4xl text-myth-cream mb-8">
                        The Archive Awaits
                    </h3>
                    <button className="group flex items-center gap-6 px-10 py-5 border border-myth-gold hover:bg-myth-gold hover:text-myth-black transition-all duration-300">
                        <span className="font-cinzel tracking-[0.2em] text-lg">VIEW ALL WORKS</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                    </button>
              </div>

          </div>
      </div>
    </section>
  );
};

export default Projects;