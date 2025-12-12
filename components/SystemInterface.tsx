import React, { useState, useEffect } from 'react';
import { Activity, Zap, Play, Pause, Mic, Radio, Maximize2, Circle } from 'lucide-react';
import SectionHeader from './SectionHeader';

const SystemInterface: React.FC = () => {
  const [time, setTime] = useState(new Date());
  const [isPlaying, setIsPlaying] = useState(true);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Animation loop for the wheel
  useEffect(() => {
    let animationFrame: number;
    const animate = () => {
      if (isPlaying) {
        setRotation(prev => (prev + 0.5) % 360);
      }
      animationFrame = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationFrame);
  }, [isPlaying]);

  return (
    <section className="py-24 md:py-32 bg-myth-black relative flex flex-col items-center justify-center overflow-hidden">
      {/* --- Background Atmosphere --- */}
      <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-myth-gold/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 mb-20">
        <SectionHeader subtitle="The Machinery" title="SYSTEM INTERFACE" />
      </div>

      {/* --- THE CONSOLE ARTIFACT (Wide Layout) --- */}
      <div className="relative w-full max-w-6xl px-4 md:px-8 perspective-[2000px]">
        
        {/* Main Chassis */}
        <div className="relative bg-[#1a1a1c] rounded-[40px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.05)] p-4 md:p-6 border-b-[12px] border-r-[4px] border-[#111] transform transition-transform duration-700 hover:rotate-x-1">
            
            {/* Inner Faceplate */}
            <div className="bg-[#222224] rounded-[30px] p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 relative overflow-hidden shadow-[inset_0_2px_20px_rgba(0,0,0,0.5)]">
                
                {/* Surface Texture */}
                <div className="absolute inset-0 bg-noise opacity-15 mix-blend-overlay pointer-events-none"></div>

                {/* --- LEFT SECTION: SCREEN & MONITORING (5 Cols) --- */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                    
                    {/* The "OLED" Display */}
                    <div className="flex-1 min-h-[300px] bg-black rounded-[24px] p-8 relative overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,1)] border border-white/5 group">
                        
                        {/* Screen Glare */}
                        <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/5 blur-3xl rounded-full pointer-events-none"></div>
                        
                        {/* Status Header */}
                        <div className="flex justify-between items-start mb-12 opacity-80">
                            <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-green-500 shadow-[0_0_8px_#22c55e]' : 'bg-red-500'} animate-pulse`}></div>
                                <span className="font-mono text-[9px] text-myth-gold tracking-widest">LIVE_FEED</span>
                            </div>
                            <Maximize2 className="w-4 h-4 text-myth-gold/40" />
                        </div>

                        {/* Main Time/Data */}
                        <div className="relative z-10">
                            <h2 className="font-mono text-6xl md:text-7xl text-myth-cream font-light tracking-tighter leading-none mb-2">
                                {time.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit' })}
                            </h2>
                            <div className="flex items-center gap-4 text-myth-gold/60 font-mono text-xs tracking-widest">
                                <span>{time.toLocaleDateString([], { month: 'short', day: 'numeric' }).toUpperCase()}</span>
                                <span className="h-px w-8 bg-myth-gold/30"></span>
                                <span>ATHENS.GR</span>
                            </div>
                        </div>

                        {/* Audio Waveform Viz (CSS Animation) */}
                        <div className="absolute bottom-8 left-8 right-8 h-12 flex items-end gap-1 opacity-60">
                            {[...Array(20)].map((_, i) => (
                                <div 
                                    key={i} 
                                    className="flex-1 bg-myth-gold rounded-t-sm animate-pulse"
                                    style={{ 
                                        height: `${Math.max(20, Math.random() * 100)}%`,
                                        animationDelay: `${i * 0.05}s`,
                                        opacity: isPlaying ? 1 : 0.2
                                    }}
                                ></div>
                            ))}
                        </div>
                    </div>

                    {/* Speaker Grille Strip */}
                    <div className="h-16 bg-[#1e1e20] rounded-2xl border border-white/5 shadow-[inset_0_2px_5px_rgba(0,0,0,0.3)] flex items-center justify-between px-6 relative overflow-hidden">
                        {/* Perforated Pattern */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-30">
                            <div className="w-full h-8 bg-[radial-gradient(circle,#d4af37_1px,transparent_1.5px)] bg-[size:6px_6px]"></div>
                        </div>
                        <span className="relative font-mono text-[9px] text-myth-gold/30 tracking-[0.3em] bg-[#1e1e20] px-2 z-10">
                            MONITOR
                        </span>
                        <Mic className="relative w-4 h-4 text-myth-gold/40 z-10" />
                    </div>
                </div>


                {/* --- RIGHT SECTION: TACTILE CONTROLS (7 Cols) --- */}
                <div className="lg:col-span-7 flex flex-col justify-between gap-8">
                    
                    {/* Top Row: Wheel & Meters */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
                        
                        {/* THE BIG WHEEL (Tape Reel) */}
                        <div className="bg-[#1e1e20] rounded-[30px] shadow-[inset_0_2px_10px_rgba(0,0,0,0.3)] border border-white/5 p-6 flex flex-col items-center justify-center relative group">
                            
                            {/* Wheel Chassis */}
                            <div 
                                className="relative w-48 h-48 md:w-56 md:h-56 rounded-full bg-[#252527] shadow-[-10px_-10px_20px_rgba(255,255,255,0.02),15px_15px_30px_rgba(0,0,0,0.6)] flex items-center justify-center cursor-pointer active:scale-[0.98] transition-transform duration-200"
                                onClick={() => setIsPlaying(!isPlaying)}
                            >
                                {/* The Rotating Disc */}
                                <div 
                                    className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-[#1a1a1c] shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)] relative overflow-hidden"
                                    style={{ transform: `rotate(${rotation}deg)` }}
                                >
                                    {/* Reflection Gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent rounded-full pointer-events-none"></div>
                                    
                                    {/* Marker Dot */}
                                    <div className="absolute top-5 left-1/2 -translate-x-1/2 w-3 h-3 bg-myth-red rounded-full shadow-[0_0_10px_#6b2b2b]"></div>
                                    
                                    {/* Concentric Lines */}
                                    <div className="absolute inset-[15%] rounded-full border border-white/5 opacity-50"></div>
                                    <div className="absolute inset-[30%] rounded-full border border-white/5 opacity-30"></div>
                                </div>
                                
                                {/* Center Hub (Static) */}
                                <div className="absolute w-12 h-12 bg-gradient-to-b from-[#333] to-[#111] rounded-full shadow-lg border border-white/10 flex items-center justify-center">
                                    <div className="w-4 h-4 rounded-full bg-[#0a0a0b]"></div>
                                </div>
                            </div>
                            
                            <div className="mt-6 flex items-center gap-2">
                                <span className="font-cinzel text-[10px] text-myth-gold/40 tracking-[0.3em]">CHRONOS REEL</span>
                            </div>
                        </div>

                        {/* Knobs & Toggles Panel */}
                        <div className="flex flex-col gap-6">
                            
                            {/* Knobs Row */}
                            <div className="bg-[#1e1e20] rounded-[24px] p-6 shadow-inner border border-white/5 flex justify-between items-center px-8">
                                {[1, 2, 3].map((k) => (
                                    <div key={k} className="flex flex-col items-center gap-3 group cursor-pointer">
                                        <div className="w-12 h-12 rounded-full bg-[#252527] shadow-[2px_4px_10px_rgba(0,0,0,0.5),-1px_-1px_2px_rgba(255,255,255,0.05)] border border-[#333] relative transform transition-transform group-hover:rotate-45">
                                            <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1 h-3 bg-myth-gold/60 rounded-full"></div>
                                        </div>
                                        <span className="font-mono text-[8px] text-myth-gold/30">PARAM.{k}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Control Pads (Tactile Buttons) */}
                            <div className="flex-1 bg-[#1e1e20] rounded-[24px] p-6 shadow-inner border border-white/5 grid grid-cols-2 gap-4">
                                
                                <button 
                                    onClick={() => setIsPlaying(!isPlaying)}
                                    className={`relative rounded-xl flex items-center justify-center transition-all duration-100 active:top-[2px] active:shadow-none border border-white/5 group
                                    ${isPlaying 
                                        ? 'bg-myth-gold shadow-[0_4px_0_#8a702a] text-myth-black' 
                                        : 'bg-[#252527] shadow-[0_4px_0_#111] text-myth-gold'
                                    }`}
                                >
                                    {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current" />}
                                </button>
                                
                                <button className="relative bg-[#252527] rounded-xl flex items-center justify-center text-myth-gold/50 shadow-[0_4px_0_#111] active:top-[2px] active:shadow-none transition-all border border-white/5 group hover:text-myth-gold">
                                    <Activity className="w-6 h-6 group-hover:animate-pulse" />
                                </button>
                                
                                <button className="relative bg-[#252527] rounded-xl flex items-center justify-center text-myth-gold/50 shadow-[0_4px_0_#111] active:top-[2px] active:shadow-none transition-all border border-white/5 group hover:text-myth-red">
                                    <div className="w-4 h-4 rounded-full bg-current group-hover:shadow-[0_0_10px_currentColor]"></div>
                                </button>
                                
                                <button className="relative bg-[#252527] rounded-xl flex items-center justify-center text-myth-gold/50 shadow-[0_4px_0_#111] active:top-[2px] active:shadow-none transition-all border border-white/5 group hover:text-myth-cream">
                                    <Zap className="w-6 h-6" />
                                </button>

                            </div>
                        </div>
                    </div>

                    {/* Bottom Label Bar */}
                    <div className="flex justify-between items-end border-t border-white/5 pt-4 px-2">
                         <div className="flex gap-4 font-mono text-[9px] text-myth-gold/30 tracking-widest">
                             <span>INPUT: ANALOG</span>
                             <span>GAIN: +6dB</span>
                         </div>
                         <div className="flex items-center gap-2">
                             <Circle className="w-2 h-2 fill-myth-gold text-myth-gold animate-pulse" />
                             <span className="font-mono text-[9px] text-myth-gold/50 tracking-widest">SYSTEM READY</span>
                         </div>
                    </div>

                </div>
            </div>
        </div>
        
        {/* Reflection on floor */}
        <div className="absolute -bottom-8 left-10 right-10 h-8 bg-black/50 blur-xl rounded-[50%]"></div>
      </div>
    </section>
  );
};

export default SystemInterface;