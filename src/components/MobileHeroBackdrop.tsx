import React, { useEffect, useRef } from 'react';

interface MobileHeroBackdropProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Mobile-only (< 768px) 60 FPS hero backdrop crossfading 3 static WebP stills
 * with GPU-composited scroll parallax (scale + translate3d) and subtle CSS ambient breathing.
 * Zero Three.js / WebGL / Draco / .glb assets are loaded on mobile devices.
 */
const MobileHeroBackdrop: React.FC<MobileHeroBackdropProps> = ({ scrollProgressRef }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const glacierRef = useRef<HTMLDivElement>(null);
  const alpineRef = useRef<HTMLDivElement>(null);
  const volcanoRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motionMq =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    let reducedMotion = motionMq ? motionMq.matches : false;

    let rafId = 0;
    let lastT = -1;
    let lastReduced = reducedMotion;
    let lastHidden: boolean | null = null;

    const applyLayerTransform = (
      el: HTMLDivElement | null,
      localProgress: number
    ) => {
      if (!el) return;
      if (reducedMotion) {
        el.style.transform = 'translate3d(0, 0, 0) scale(1)';
        return;
      }
      const scale = 1.02 + localProgress * 0.06; // 1.02 -> 1.08
      const y = -12 * localProgress; // 0px -> -12px
      el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
    };

    const update = () => {
      rafId = 0;
      const t = clamp01(scrollProgressRef.current);

      const wrap = wrapRef.current;
      if (wrap) {
        const sc = document.getElementById('scroll-container');
        const act1Height = sc ? Math.max(1, sc.offsetHeight) : Math.max(1, window.innerHeight * 4.8);
        const hidden = window.scrollY >= act1Height + 140;
        if (hidden !== lastHidden) {
          lastHidden = hidden;
          wrap.style.visibility = hidden ? 'hidden' : 'visible';
          wrap.classList.toggle('mobile-hero-paused', hidden);
        }
      }

      if (Math.abs(t - lastT) <= 0.0004 && reducedMotion === lastReduced) {
        return;
      }
      lastT = t;
      lastReduced = reducedMotion;

      // Match desktop GlacierScene phase windows (0.0 Glacier -> 0.45 Alpine -> 0.90 Volcano)
      const alpineOpacity = smoothstep(0.16, 0.30, t);
      const volcanoOpacity = smoothstep(0.58, 0.74, t);
      // Attenuate dark top scrim during Phase 2 daylight so dark #0F172A copy remains crisp over alpine sky
      const p2Daylight = smoothstep(0.22, 0.32, t) * (1 - smoothstep(0.56, 0.66, t));
      const scrimOpacity = 1 - p2Daylight * 0.85;

      // Local phase progress for scroll-linked Ken Burns zoom + vertical parallax
      const p1Local = clamp01(t / 0.32);
      const p2Local = clamp01((t - 0.16) / (0.74 - 0.16));
      const p3Local = clamp01((t - 0.58) / (1.0 - 0.58));

      applyLayerTransform(glacierRef.current, p1Local);

      if (alpineRef.current) {
        alpineRef.current.style.opacity = alpineOpacity.toFixed(3);
        applyLayerTransform(alpineRef.current, p2Local);
      }

      if (volcanoRef.current) {
        volcanoRef.current.style.opacity = volcanoOpacity.toFixed(3);
        applyLayerTransform(volcanoRef.current, p3Local);
      }

      if (scrimRef.current) {
        scrimRef.current.style.opacity = scrimOpacity.toFixed(3);
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      lastT = -1;
      schedule();
    };

    // Sync immediately on mount and again on the next frame after parent App useEffect seeds scrollProgressRef
    update();
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    if (motionMq) {
      if (typeof motionMq.addEventListener === 'function') {
        motionMq.addEventListener('change', onMotionChange);
      } else {
        motionMq.addListener(onMotionChange);
      }
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (motionMq) {
        if (typeof motionMq.removeEventListener === 'function') {
          motionMq.removeEventListener('change', onMotionChange);
        } else {
          motionMq.removeListener(onMotionChange);
        }
      }
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="fixed inset-x-0 top-0 hero-sticky-vh z-0 pointer-events-none overflow-hidden bg-[#070B14]"
    >
      {/* Phase 1 base layer */}
      <div
        ref={glacierRef}
        className="absolute inset-0 origin-center"
        style={{
          opacity: 1,
          transform: 'translate3d(0, 0, 0) scale(1.02)',
          willChange: 'transform, opacity',
        }}
      >
        <div className="mobile-hero-ambient w-full h-full will-change-transform">
          <img
            src="/images/hero-glacier.webp"
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="async"
            draggable={false}
            className="w-full h-full object-cover object-[50%_bottom] select-none"
          />
        </div>
      </div>

      {/* Phase 2 alpine crossfade layer */}
      <div
        ref={alpineRef}
        className="absolute inset-0 origin-center"
        style={{
          opacity: 0,
          transform: 'translate3d(0, 0, 0) scale(1.02)',
          willChange: 'transform, opacity',
        }}
      >
        <div className="mobile-hero-ambient mobile-hero-ambient-alpine w-full h-full will-change-transform">
          <img
            src="/images/hero-alpine.webp"
            alt=""
            loading="eager"
            decoding="async"
            draggable={false}
            className="w-full h-full object-cover object-[50%_bottom] select-none"
          />
        </div>
      </div>

      {/* Phase 3 volcano crossfade layer */}
      <div
        ref={volcanoRef}
        className="absolute inset-0 origin-center"
        style={{
          opacity: 0,
          transform: 'translate3d(0, 0, 0) scale(1.02)',
          willChange: 'transform, opacity',
        }}
      >
        <div className="mobile-hero-ambient mobile-hero-ambient-volcano w-full h-full will-change-transform">
          <img
            src="/images/hero-volcano.webp"
            alt=""
            loading="eager"
            decoding="async"
            draggable={false}
            className="w-full h-full object-cover object-[50%_bottom] select-none"
          />
        </div>
      </div>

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
