/** 实现具有平滑跟随和悬停反馈效果的自定义鼠标指针 */
import React, { useEffect, useState, useRef } from 'react';

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Use refs for smooth animation
  const cursorRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a') ||
        target.classList.contains('cursor-hover')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isVisible]);

  // Smooth trail animation
  useEffect(() => {
    let animationFrameId: number;

    const animateTrail = () => {
      if (trailRef.current) {
        const dx = position.x - (parseFloat(trailRef.current.style.left) || 0);
        const dy = position.y - (parseFloat(trailRef.current.style.top) || 0);

        // Linear interpolation for smooth following
        const x = (parseFloat(trailRef.current.style.left) || 0) + dx * 0.15;
        const y = (parseFloat(trailRef.current.style.top) || 0) + dy * 0.15;

        trailRef.current.style.left = `${x}px`;
        trailRef.current.style.top = `${y}px`;
      }
      animationFrameId = requestAnimationFrame(animateTrail);
    };

    animationFrameId = requestAnimationFrame(animateTrail);
    return () => cancelAnimationFrame(animationFrameId);
  }, [position]);

  if (typeof window === 'undefined') return null;

  return (
    <>
      {/* Main Cursor Dot */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 bg-hermes-orange rounded-full pointer-events-none z-[9999] mix-blend-difference transition-transform duration-100 ease-out"
        style={{
          transform: `translate3d(${position.x - 4}px, ${position.y - 4}px, 0) scale(${isHovering ? 0 : 1})`,
          opacity: isVisible ? 1 : 0
        }}
      />

      {/* Trail Ring */}
      <div
        ref={trailRef}
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-[9998] border border-hermes-orange transition-all duration-300 ease-out flex items-center justify-center`}
        style={{
          width: isHovering ? '60px' : '30px',
          height: isHovering ? '60px' : '30px',
          transform: 'translate3d(-50%, -50%, 0)',
          backgroundColor: isHovering ? 'rgba(243, 112, 33, 0.1)' : 'transparent',
          borderColor: isHovering ? '#f37021' : 'rgba(243, 112, 33, 0.5)',
          opacity: isVisible ? 1 : 0
        }}
      >
        {/* Crosshair decoration inside ring */}
        <div className={`absolute w-full h-[1px] bg-hermes-orange/50 transition-opacity duration-300 ${isHovering ? 'opacity-100' : 'opacity-0'}`} />
        <div className={`absolute h-full w-[1px] bg-hermes-orange/50 transition-opacity duration-300 ${isHovering ? 'opacity-100' : 'opacity-0'}`} />
      </div>
    </>
  );
};

export default CustomCursor;