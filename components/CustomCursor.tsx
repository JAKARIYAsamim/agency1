import React, { useEffect, useRef, useState } from 'react';

const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Position refs for smooth animation (LERP)
  const cursorP = useRef({ x: 0, y: 0 });
  const followerP = useRef({ x: 0, y: 0 });
  const targetP = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Only enable on devices with fine pointers (mouse)
    if (window.matchMedia("(pointer: fine)").matches) {
      setIsVisible(true);
    }

    const moveCursor = (e: MouseEvent) => {
      targetP.current.x = e.clientX;
      targetP.current.y = e.clientY;
      
      // The main dot moves instantly for responsiveness
      if (cursorRef.current) {
         cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check for interactive elements
      const isInteractive =
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.closest('button') ||
        target.closest('a') ||
        target.classList.contains('cursor-pointer') ||
        target.getAttribute('role') === 'button';

      setIsHovering(!!isInteractive);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Animation Loop for the follower
  useEffect(() => {
    let animationFrame: number;

    const animate = () => {
      // LERP logic for smooth trailing
      // Calculate distance
      const dx = targetP.current.x - followerP.current.x;
      const dy = targetP.current.y - followerP.current.y;

      // Move a percentage of the distance (speed)
      followerP.current.x += dx * 0.12; 
      followerP.current.y += dy * 0.12;

      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${followerP.current.x}px, ${followerP.current.y}px, 0)`;
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* MAIN DOT (Instant) */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 z-[100] pointer-events-none mix-blend-difference"
        style={{ marginTop: '-4px', marginLeft: '-4px' }}
      >
          <div className={`w-2 h-2 bg-myth-gold rotate-45 transition-all duration-300 ${isHovering ? 'scale-0' : 'scale-100'}`}></div>
      </div>

      {/* TRAILING RING (Smooth) */}
      <div
        ref={followerRef}
        className="fixed top-0 left-0 z-[99] pointer-events-none mix-blend-difference flex items-center justify-center"
        style={{ marginTop: '-20px', marginLeft: '-20px' }}
      >
          {/* Container for animations */}
          <div 
             className={`relative w-10 h-10 flex items-center justify-center transition-all duration-500 ease-out
                ${isHovering ? 'scale-[1.8] rotate-90' : 'scale-100 rotate-0'}
                ${isClicking ? 'scale-[1.4]' : ''}
             `}
          >
              {/* Outer Ring */}
              <div className={`absolute inset-0 border border-myth-gold/40 rounded-full transition-all duration-300 ${isHovering ? 'border-dashed border-myth-gold opacity-100' : 'opacity-40'}`}></div>
              
              {/* Inner Crosshair (Only visible on hover) */}
              <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isHovering ? 'opacity-100' : 'opacity-0'}`}>
                 <div className="w-1 h-3 bg-myth-gold"></div>
                 <div className="absolute w-3 h-1 bg-myth-gold"></div>
              </div>

              {/* Decorative Corners (Greek Vibe) */}
              <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-1 h-1 bg-myth-gold rounded-full transition-all duration-300 ${isHovering ? 'opacity-100' : 'opacity-0'}`}></div>
              <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1 w-1 h-1 bg-myth-gold rounded-full transition-all duration-300 ${isHovering ? 'opacity-100' : 'opacity-0'}`}></div>
              
              {/* Pulse Effect on Click */}
              {isClicking && (
                  <div className="absolute inset-0 rounded-full border border-myth-gold animate-ping opacity-50"></div>
              )}
          </div>
      </div>
    </>
  );
};

export default CustomCursor;