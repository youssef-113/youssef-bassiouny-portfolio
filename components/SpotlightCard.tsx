import React, { useRef, MouseEvent } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  onClick?: () => void;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(6, 182, 212, 0.14)',
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Direct CSS custom property update — zero React re-renders on mousemove
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`group/spot relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B1120]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-200 ease-out hover:border-cyan-500/35 ${className}`}
    >
      {/* Radial Spotlight Overlay driven by CSS variables */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover/spot:opacity-100 transition-opacity duration-200 ease-out"
        style={{
          background: `radial-gradient(450px circle at var(--mx, 50%) var(--my, 50%), ${spotlightColor}, rgba(139, 92, 246, 0.06), transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

export default SpotlightCard;
