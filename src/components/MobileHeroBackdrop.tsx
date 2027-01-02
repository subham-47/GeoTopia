import React, { useEffect, useRef } from 'react';

interface MobileHeroBackdropProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Mobile-only (< 768px) 60 FPS hero backdrop crossfading 3 static WebP stills.
 * Zero Three.js / WebGL / Draco / .glb assets are loaded on mobile devices.
 */
const MobileHeroBackdrop: React.FC<MobileHeroBackdropProps> = ({ scrollProgressRef }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const alpineRef = useRef<HTMLImageElement>(null);
  const volcanoRef = useRef<HTMLImageElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    let lastAlpine = -1;
    let lastVolcano = -1;
    let lastScrim = -1;

    const update = () => {
      rafId = 0;
      const t = scrollProgressRef.current;

      const wrap = wrapRef.current;
      if (wrap) {
        const sc = document.getElementById('scroll-container');
        const act1Height = sc ? Math.max(1, sc.offsetHeight) : Math.max(1, window.innerHeight * 4.8);
        wrap.style.visibility = window.scrollY >= act1Height + 140 ? 'hidden' : 'visible';
      }

      const alpineOpacity = smoothstep(0.16, 0.30, t);
      const volcanoOpacity = smoothstep(0.56, 0.72, t);
      // Attenuate dark top scrim during Phase 2 daylight so dark #0F172A copy remains crisp over alpine sky
      const p2Daylight = smoothstep(0.22, 0.32, t) * (1 - smoothstep(0.54, 0.64, t));
      const scrimOpacity = 1 - p2Daylight * 0.85;

      if (alpineRef.current && Math.abs(alpineOpacity - lastAlpine) > 0.001) {
        lastAlpine = alpineOpacity;
        alpineRef.current.style.opacity = alpineOpacity.toFixed(3);
      }
      if (volcanoRef.current && Math.abs(volcanoOpacity - lastVolcano) > 0.001) {
        lastVolcano = volcanoOpacity;
        volcanoRef.current.style.opacity = volcanoOpacity.toFixed(3);
      }
      if (scrimRef.current && Math.abs(scrimOpacity - lastScrim) > 0.001) {
        lastScrim = scrimOpacity;
        scrimRef.current.style.opacity = scrimOpacity.toFixed(3);
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="fixed inset-x-0 top-0 hero-sticky-vh z-0 pointer-events-none overflow-hidden bg-[#070B14]"
    >
      {/* Phase 1 base layer */}
      <img
        src="/images/hero-glacier.webp"
        alt=""
        loading="eager"
        fetchPriority="high"
        decoding="async"
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover object-[65%_bottom] select-none"
        style={{ opacity: 1 }}
      />

      {/* Phase 2 alpine crossfade layer */}
      <img
        ref={alpineRef}
        src="/images/hero-alpine.webp"
        alt=""
        loading="eager"
        decoding="async"
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover object-[65%_bottom] select-none"
        style={{ opacity: 0, willChange: 'opacity' }}
      />

      {/* Phase 3 volcano crossfade layer */}
      <img
        ref={volcanoRef}
        src="/images/hero-volcano.webp"
        alt=""
        loading="eager"
        decoding="async"
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover object-[65%_bottom] select-none"
        style={{ opacity: 0, willChange: 'opacity' }}
      />

      {/* Top-down dark gradient scrim keeping upper-third copy razor-sharp on dark phases */}
      <div
        ref={scrimRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(7,11,20,0.72) 0%, rgba(7,11,20,0.2) 48%, transparent 75%)',
          opacity: 1,
          willChange: 'opacity',
        }}
      />
    </div>
  );
};

export default MobileHeroBackdrop;
