import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface CrosshairProps {
  color?: string;
}

export const Crosshair: React.FC<CrosshairProps> = ({
  color = 'rgba(198, 167, 94, 0.55)'
}) => {
  const [isDesktop, setIsDesktop] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const lineHRef = useRef<HTMLDivElement>(null);
  const lineVRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if device is desktop and non-touch
    const checkDevice = () => {
      const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      const isWide = window.innerWidth >= 768;
      setIsDesktop(!isTouch && isWide);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  useEffect(() => {
    if (!isDesktop || !cursorRef.current) return;

    const cursor = cursorRef.current;
    const ring = ringRef.current;
    const lineH = lineHRef.current;
    const lineV = lineVRef.current;

    gsap.set(cursor, { xPercent: -50, yPercent: -50, opacity: 0 });
    if (ring) gsap.set(ring, { xPercent: -50, yPercent: -50 });

    const xSetter = gsap.quickSetter(cursor, 'x', 'px');
    const ySetter = gsap.quickSetter(cursor, 'y', 'px');

    let ringX = window.innerWidth / 2;
    let ringY = window.innerHeight / 2;
    let mouseX = ringX;
    let mouseY = ringY;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      gsap.to(cursor, { opacity: 1, duration: 0.2 });
      xSetter(mouseX);
      ySetter(mouseY);

      if (lineH) gsap.to(lineH, { top: mouseY, duration: 0.15, ease: 'power2.out' });
      if (lineV) gsap.to(lineV, { left: mouseX, duration: 0.15, ease: 'power2.out' });
    };

    const handleMouseLeave = () => {
      gsap.to(cursor, { opacity: 0, duration: 0.3 });
      if (lineH) gsap.to(lineH, { opacity: 0, duration: 0.3 });
      if (lineV) gsap.to(lineV, { opacity: 0, duration: 0.3 });
    };

    const handleMouseEnter = () => {
      gsap.to(cursor, { opacity: 1, duration: 0.3 });
      if (lineH) gsap.to(lineH, { opacity: 0.4, duration: 0.3 });
      if (lineV) gsap.to(lineV, { opacity: 0.4, duration: 0.3 });
    };

    // Smooth trailing ticker for the ring
    const ticker = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      if (ring) {
        gsap.set(ring, { x: ringX, y: ringY });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    gsap.ticker.add(ticker);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      gsap.ticker.remove(ticker);
    };
  }, [isDesktop]);

  if (!isDesktop) return null;

  return (
    <div className="crosshair-wrapper" style={{ pointerEvents: 'none', position: 'fixed', inset: 0, zIndex: 9999 }}>
      {/* Subtle guide lines across screen */}
      <div
        ref={lineHRef}
        style={{
          position: 'fixed',
          left: 0,
          right: 0,
          height: '1px',
          background: `linear-gradient(90deg, transparent 0%, ${color} 50%, transparent 100%)`,
          opacity: 0.25,
          pointerEvents: 'none'
        }}
      />
      <div
        ref={lineVRef}
        style={{
          position: 'fixed',
          top: 0,
          bottom: 0,
          width: '1px',
          background: `linear-gradient(180deg, transparent 0%, ${color} 50%, transparent 100%)`,
          opacity: 0.25,
          pointerEvents: 'none'
        }}
      />

      {/* Main center crosshair dot */}
      <div
        ref={cursorRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: '#C6A75E',
          boxShadow: '0 0 10px #C6A75E',
          pointerEvents: 'none'
        }}
      />

      {/* Trailing Hexagon / Ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '36px',
          height: '36px',
          border: '1px dashed rgba(198, 167, 94, 0.6)',
          borderRadius: '8px',
          transform: 'rotate(45deg)',
          pointerEvents: 'none',
          transition: 'transform 0.1s ease-out'
        }}
      />
    </div>
  );
};
