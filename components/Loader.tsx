import React, { useEffect, useState } from 'react';
import GreekPattern from './GreekPattern';
import { Sparkles, Cpu, Disc } from 'lucide-react';

interface LoaderProps {
  onComplete: () => void;
}

const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const [statusText, setStatusText] = useState("INITIALIZING");

  const statusMessages = [
    "PARSING GEOMETRY...",
    "ESTABLISHING UPLINK...",
    "SYNCING CHRONOS...",
    "LOADING ARTIFACTS...",
    "DECRYPTING ARCHIVES..."
  ];

  useEffect(() => {
    // Randomize status text every 800ms
    const textInterval = setInterval(() => {
      setStatusText(statusMessages[Math.floor(Math.random() * statusMessages.length)]);
    }, 800);

    // Progress Simulation
    const timer = setInterval(() => {
      setProgress((prev) => {
        // Variable speed for organic feel
        const increment = Math.random() * 2 + 0.5;
        const newProgress = prev + increment;

        if (newProgress >= 100) {
          clearInterval(timer);
          clearInterval(textInterval);
          return 100;
        }
        return newProgress;
      });
    }, 30);

    return () => {
      clearInterval(timer);
      clearInterval(textInterval);
    };
  }, []);

  // Trigger Exit Animation when progress hits 100
  useEffect(() => {
    if (progress >= 100) {
      // Small delay at 100% before opening
      setTimeout(() => {
        setIsExiting(true);
      }, 500);

      // Notify parent after animation
      setTimeout(() => {
        onComplete();
      }, 2000); // 500ms delay + 1.5s animation
    }
  }, [progress, onComplete]);

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden pointer-events-none`}>
      
      {/* --- LEFT GATE PANEL --- */}
      <div 
        className={`absolute inset-y-0 left-0 w-1/2 bg-[#050505] border-r border-myth-gold/20 flex items-center justify-end pr-8 md:pr-16 transition-transform duration-[1.5s] ease-[cubic-bezier(0.83,0,0.17,1)] will-change-transform z-20 ${isExiting ? '-translate-x-full' : 'translate-x-0'}`}
      >
          {/* Vertical Decorative Line */}
          <div className="absolute right-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-myth-gold/10 to-transparent"></div>
          
          {/* Left Pattern */}
          <div className={`transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-10'}`}>
             <GreekPattern vertical className="h-64 w-8 text-myth-gold" />
          </div>
      </div>

      {/* --- RIGHT GATE PANEL --- */}
      <div 
        className={`absolute inset-y-0 right-0 w-1/2 bg-[#050505] border-l border-myth-gold/20 flex items-center justify-start pl-8 md:pl-16 transition-transform duration-[1.5s] ease-[cubic-bezier(0.83,0,0.17,1)] will-change-transform z-20 ${isExiting ? 'translate-x-full' : 'translate-x-0'}`}
      >
           {/* Vertical Decorative Line */}
           <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-myth-gold/10 to-transparent"></div>

           {/* Right Pattern */}
           <div className={`transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-10'}`}>
             <GreekPattern vertical className="h-64 w-8 text-myth-gold" />
           </div>
      </div>

      {/* --- CENTER LOADING CONTENT (Fades out before gate opens) --- */}
      <div className={`relative z-30 flex flex-col items-center justify-center transition-all duration-700 ${isExiting ? 'opacity-0 scale-110 blur-sm' : 'opacity-100 scale-100'}`}>
          
          {/* Main Rotating Astrolabe */}
          <div className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center mb-12">
              
              {/* Ring 1 */}
              <div className="absolute inset-0 border border-myth-gold/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
              {/* Ring 2 (Dashed) */}
              <div className="absolute inset-4 border border-dashed border-myth-gold/30 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
              {/* Ring 3 (Inner) */}
              <div className="absolute inset-12 border border-myth-gold/10 rounded-full"></div>

              {/* Center Glow */}
              <div className="absolute w-24 h-24 bg-myth-gold/5 blur-2xl rounded-full animate-pulse"></div>

              {/* Progress Number */}
              <div className="relative flex flex-col items-center">
                  <span className="font-cinzel font-bold text-5xl md:text-6xl text-myth-cream tracking-tighter tabular-nums">
                      {Math.floor(progress).toString().padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[10px] text-myth-gold tracking-[0.5em] mt-2">PERCENT</span>
              </div>

              {/* Orbiting Dot */}
              <div className="absolute inset-0 animate-[spin_3s_linear_infinite]">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-myth-gold rounded-full shadow-[0_0_10px_#d4af37]"></div>
              </div>
          </div>

          {/* Status Text & Bar */}
          <div className="w-64 flex flex-col items-center gap-4">
              <div className="flex items-center gap-3 font-mono text-[10px] text-myth-gold/60 tracking-widest uppercase h-4">
                  <Sparkles className="w-3 h-3 animate-spin" />
                  <span>{progress >= 100 ? "ACCESS GRANTED" : statusText}</span>
              </div>
              
              {/* Progress Bar Container */}
              <div className="w-full h-[2px] bg-myth-dark relative overflow-hidden">
                  <div 
                    className="absolute inset-y-0 left-0 bg-myth-gold shadow-[0_0_10px_#d4af37] transition-all duration-100 ease-out"
                    style={{ width: `${progress}%` }}
                  ></div>
              </div>
          </div>

          {/* Footer Quote */}
          <div className="absolute -bottom-32 text-center opacity-40">
              <p className="font-cormorant italic text-myth-cream text-sm tracking-wide">
                  "The beginning is the most important part of the work."
              </p>
          </div>

      </div>

      {/* Background Noise Overlay (Persistent) */}
      <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none z-10"></div>
    </div>
  );
};

export default Loader;