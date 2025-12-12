import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Brands from './components/Brands';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import SystemInterface from './components/SystemInterface';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';

const App: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-myth-black relative font-cormorant selection:bg-myth-gold selection:text-myth-black cursor-none">
      
      {/* --- CUSTOM CURSOR --- */}
      <CustomCursor />

      {/* --- LOADING SCREEN --- */}
      {isLoading && (
        <Loader onComplete={() => setIsLoading(false)} />
      )}

      {/* Global Grain Texture Overlay */}
      <div className="fixed inset-0 bg-noise pointer-events-none z-50 opacity-40 mix-blend-overlay"></div>
      
      {/* Ambient Mouse Glow */}
      <div 
        className="fixed pointer-events-none z-0 w-[600px] h-[600px] rounded-full bg-myth-gold/5 blur-[120px] transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2"
        style={{ left: mousePosition.x, top: mousePosition.y }}
      />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Brands />
          <About />
          <Services />
          <Projects />
          <SystemInterface />
          <Testimonials />
          <Contact />
        </main>
      </div>
      
      {/* Vintage Frame Border for the whole screen */}
      <div className="fixed inset-0 border-[12px] border-double border-myth-gold/20 pointer-events-none z-40 hidden lg:block"></div>
      <div className="fixed top-3 left-3 w-4 h-4 border-t border-l border-myth-gold z-40"></div>
      <div className="fixed top-3 right-3 w-4 h-4 border-t border-r border-myth-gold z-40"></div>
      <div className="fixed bottom-3 left-3 w-4 h-4 border-b border-l border-myth-gold z-40"></div>
      <div className="fixed bottom-3 right-3 w-4 h-4 border-b border-r border-myth-gold z-40"></div>
    </div>
  );
};

export default App;