import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Lenis from 'lenis';
import { Menu, X, Box, Layers, Clock, FlaskConical, ArrowRight, Check } from 'lucide-react';
import { cn } from './lib/utils';
import MobileHeroBackdrop from './components/MobileHeroBackdrop';
import ContentOverlay from './components/ContentOverlay';

// Lazy-loaded strictly on desktop (>= 768px) so mobile browsers download 0 KB of Three.js / Draco / .glb assets
const GlacierScene = React.lazy(() => import('./components/GlacierScene'));

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = React.useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );

  React.useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  return isDesktop;
}
import MobileNavDrawer from './components/MobileNavDrawer';
import Logo from './components/Logo';
import QuizTopics from './pages/QuizTopics';
import QuizPage from './pages/QuizPage';
import GlacierLabHub from './pages/GlacierLabHub';
import CrystalLab from './pages/CrystalLab';
import MineralDatabase from './pages/MineralDatabase';
import VirtualMicroscope from './pages/VirtualMicroscope';
import TimeScale from './pages/TimeScale';
import PetrologyLab from './pages/PetrologyLab';

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function App() {
  const isDesktop = useIsDesktop();
  const isCleanCapture =
    import.meta.env.DEV &&
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('clean') === '1';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const mobileTriggerRef = React.useRef<HTMLButtonElement>(null);
  const heroOverlayRef = React.useRef<HTMLDivElement>(null);
  const p2OverlayRef = React.useRef<HTMLDivElement>(null);
  const p3OverlayRef = React.useRef<HTMLDivElement>(null);
  const cueScrimRef = React.useRef<HTMLDivElement>(null);
  const cueLabelRef = React.useRef<HTMLDivElement>(null);
  const deskRailWrapRef = React.useRef<HTMLDivElement>(null);
  const mobDotRefs = React.useRef<Array<HTMLSpanElement | null>>([null, null, null]);
  const mobTextRefs = React.useRef<Array<HTMLSpanElement | null>>([null, null, null]);
  const deskDotRefs = React.useRef<Array<HTMLSpanElement | null>>([null, null, null]);
  const deskTextRefs = React.useRef<Array<HTMLSpanElement | null>>([null, null, null]);
  const scrollProgressRef = React.useRef(0);
  const chapterRef = React.useRef<number>(0);
  const cueRef = React.useRef<boolean | null>(null);
  const noopPhaseUpdate = React.useCallback(() => {}, []);

  React.useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };

    let scrollRafId = 0;
    const applyOverlays = () => {
      scrollRafId = 0;
      const y = window.scrollY;
      const nextCue = y <= 120;
      if (nextCue !== cueRef.current) {
        cueRef.current = nextCue;
        if (cueScrimRef.current) {
          cueScrimRef.current.style.opacity = nextCue ? '1' : '0';
        }
        if (cueLabelRef.current) {
          cueLabelRef.current.style.opacity = nextCue ? '0.75' : '0';
          cueLabelRef.current.setAttribute('aria-hidden', String(!nextCue));
        }
      }

      // Hero scroll progress spans the pinned sticky track (0.00 -> 1.00 while sticky stays pinned):
      const sc = document.getElementById('scroll-container');
      const act1Height = sc ? Math.max(1, sc.offsetHeight) : Math.max(1, window.innerHeight * 4.8);
      const maxPinScroll = Math.max(1, act1Height - window.innerHeight);
      const t = Math.max(0, Math.min(1, y / maxPinScroll));
      scrollProgressRef.current = t;

      const nextChapter: 1 | 2 | 3 = t < 0.25 ? 1 : t < 0.52 ? 2 : 3;
      if (nextChapter !== chapterRef.current) {
        chapterRef.current = nextChapter;
        const railWrap = deskRailWrapRef.current;
        if (railWrap) {
          railWrap.classList.toggle('bg-[#071A2B]/45', nextChapter >= 2);
          railWrap.classList.toggle('backdrop-blur-sm', nextChapter >= 2);
          railWrap.classList.toggle('px-2', nextChapter >= 2);
          railWrap.classList.toggle('py-3', nextChapter >= 2);
          railWrap.classList.toggle('rounded-full', nextChapter >= 2);
        }
        for (let idx = 0; idx < 3; idx++) {
          const isActive = nextChapter === idx + 1;
          const mDot = mobDotRefs.current[idx];
          const mTxt = mobTextRefs.current[idx];
          if (mDot) {
            mDot.className = cn(
              'rounded-full transition-all duration-300',
              isActive ? (nextChapter === 3 ? 'w-2 h-2 bg-[#FDBA74]' : 'w-2 h-2 bg-[#E6C675]') : 'w-1.5 h-1.5 bg-white/35'
            );
          }
          if (mTxt) {
            mTxt.className = cn(
              'font-mono text-[10px] tracking-[0.14em] transition-colors duration-300',
              isActive ? (nextChapter === 3 ? 'text-[#FDBA74] font-semibold' : 'text-[#F8FAFC] font-semibold') : 'text-white/45'
            );
          }
          const dDot = deskDotRefs.current[idx];
          const dTxt = deskTextRefs.current[idx];
          if (dDot) {
            dDot.className = cn(
              'rounded-full transition-all duration-300',
              isActive ? (nextChapter === 3 ? 'w-2 h-2 bg-[#FDBA74]' : 'w-2 h-2 bg-[#E6C675]') : 'w-1.5 h-1.5 bg-white/35'
            );
          }
          if (dTxt) {
            dTxt.className = cn(
              'font-mono text-[10px] tracking-[0.16em] transition-colors duration-300',
              isActive ? (nextChapter === 3 ? 'text-[#FDBA74] font-semibold' : 'text-[#F8FAFC] font-semibold') : 'text-white/45'
            );
          }
        }
      }

      const isMob = window.innerWidth < 768;

      // Direct DOM opacity/transform writes — ZERO React re-renders during scroll!
      const hEl = heroOverlayRef.current;
      if (hEl) {
        const nextHeroOpacity = t <= 0.15 ? 1 : t >= 0.25 ? 0 : 1 - (t - 0.15) / 0.10;
        hEl.style.opacity = String(nextHeroOpacity);
        hEl.style.pointerEvents = nextHeroOpacity > 0.05 ? 'auto' : 'none';
      }

      const p2El = p2OverlayRef.current;
      if (p2El) {
        const p2In = smoothstep(0.24, 0.32, t);
        const p2Out = 1.0 - smoothstep(0.58, 0.64, t);
        const p2Opacity = p2In * p2Out;
        const p2Y = (1 - p2In) * 18 - (1 - p2Out) * 14;
        p2El.style.opacity = String(p2Opacity);
        p2El.style.transform = `translate3d(0, ${p2Y.toFixed(2)}px, 0)`;
        p2El.style.pointerEvents = p2Opacity < 0.05 ? 'none' : 'auto';
        p2El.setAttribute('aria-hidden', String(p2Opacity < 0.05));
      }

      const p3El = p3OverlayRef.current;
      if (p3El) {
        const p3In = smoothstep(0.70, 0.76, t);
        const p3Opacity = p3In;
        const p3Y = (1 - p3In) * 14;
        p3El.style.opacity = String(p3Opacity);
        p3El.style.transform = isMob
          ? `translate3d(0, ${p3Y.toFixed(2)}px, 0)`
          : `translate3d(0, calc(-50% + ${p3Y.toFixed(2)}px), 0)`;
        p3El.style.pointerEvents = p3Opacity < 0.05 ? 'none' : 'auto';
        p3El.setAttribute('aria-hidden', String(p3Opacity < 0.05));
        const p3Link = p3El.querySelector('a');
        if (p3Link) {
          p3Link.style.pointerEvents = p3Opacity >= 0.05 ? 'auto' : 'none';
        }
      }
    };

    const handleScroll = () => {
      const sc = document.getElementById('scroll-container');
      const act1Height = sc ? Math.max(1, sc.offsetHeight) : Math.max(1, window.innerHeight * 4.8);
      const maxPinScroll = Math.max(1, act1Height - window.innerHeight);
      scrollProgressRef.current = Math.max(0, Math.min(1, window.scrollY / maxPinScroll));
      if (!scrollRafId) {
        scrollRafId = requestAnimationFrame(applyOverlays);
      }
    };

    applyOverlays();
    window.addEventListener('keydown', handleEsc);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis: Lenis | null = null;
    let lenisRafId = 0;

    if (!prefersReducedMotion) {
      lenis = new Lenis({
        lerp: 0.085,
        wheelMultiplier: 0.9,
        smoothWheel: true,
      });
      lenis.on('scroll', handleScroll);

      const onLenisRaf = (time: number) => {
        if (!lenis) return;
        lenis.raf(time);
        lenisRafId = requestAnimationFrame(onLenisRaf);
      };
      lenisRafId = requestAnimationFrame(onLenisRaf);
    }

    return () => {
      window.removeEventListener('keydown', handleEsc);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (scrollRafId) cancelAnimationFrame(scrollRafId);
      if (lenisRafId) cancelAnimationFrame(lenisRafId);
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
    };
  }, []);

  // Vertical 3-dot chapter progress rail (stays visible through Phase 3 hold plateau)
  const railOpacity = 1.0;

  return (
    <div
      data-theme="night"
      className="relative overflow-x-clip bg-[var(--bg)] text-[var(--text)] min-h-screen selection:bg-[#E6C675]/30"
    >
      {isDesktop ? (
        <React.Suspense fallback={<div className="fixed inset-0 bg-[#070B14]" />}>
          <GlacierScene onPhaseUpdate={noopPhaseUpdate} />
        </React.Suspense>
      ) : (
        <MobileHeroBackdrop scrollProgressRef={scrollProgressRef} />
      )}

      {/* --- TOP NAVIGATION BAR (Natural Scroll, Container-Aligned) --- */}
      <nav className={cn('absolute top-0 inset-x-0 z-40 h-14 bg-transparent border-b border-transparent', isCleanCapture && 'invisible pointer-events-none')}>
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between gap-6">
          {/* Left Cluster: Logo + Desktop Nav Links */}
          <div className="flex items-center gap-6 min-w-0">
            <Link to="/" className="group inline-flex items-center shrink-0">
              <Logo size="md" wordmarkClassName="text-[var(--text)]" />
            </Link>

            {/* Desktop Menu (Hidden on Mobile) */}
            <div className="hidden md:flex items-center gap-5">
              <Link
                to="/"
                className="text-[13.5px] font-medium tracking-normal text-[var(--text-muted)] hover:text-[var(--text)] transition-colors whitespace-nowrap"
              >
                Home
              </Link>

              {/* 1. Topic Library */}
              <div className="relative group">
                <button
                  onClick={() => {
                    const el = document.getElementById('topics');
                    el && window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: 'smooth' });
                  }}
                  className="flex items-center gap-1.5 h-14 text-[13.5px] font-medium tracking-normal text-[var(--text-muted)] hover:text-[var(--text)] transition-colors whitespace-nowrap"
                >
                  Topic Library <span className="text-[9px] opacity-60 group-hover:rotate-180 transition-transform">▼</span>
                </button>
            <div className="absolute top-[100%] left-1/2 -translate-x-1/2 w-[600px] invisible opacity-0 translate-y-4 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out bg-slate-950 border border-white/10 rounded-xl p-6 shadow-[0_24px_80px_rgba(0,0,0,0.8)] grid grid-cols-2 gap-8 text-left normal-case tracking-normal">
              <div>
                <h4 className="text-[10px] font-mono text-blue-500 uppercase tracking-widest mb-4 border-b border-white/10 pb-2">Foundational</h4>
                <div className="space-y-4">
                  <Link to="/database" className="flex items-start gap-3 hover:bg-white/5 p-2 -m-2 rounded-lg cursor-pointer transition-colors group/link">
                    <span className="text-lg">💎</span>
                    <div>
                      <div className="text-sm font-bold text-slate-200 group-hover/link:text-blue-400 transition-colors">Mineral Database</div>
                      <div className="text-xs text-slate-500 mt-0.5">Searchable catalog & properties</div>
                    </div>
                  </Link>
                  <div className="flex items-start gap-3 hover:bg-white/5 p-2 -m-2 rounded-lg cursor-pointer transition-colors group/link">
                    <span className="text-lg">🪨</span>
                    <div>
                      <div className="text-sm font-bold text-slate-200 group-hover/link:text-blue-400 transition-colors">Petrology</div>
                      <div className="text-xs text-slate-500 mt-0.5">Igneous, sedimentary, metamorphic</div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-[10px] font-mono text-blue-500 uppercase tracking-widest mb-4 border-b border-white/10 pb-2">Applied</h4>
                <div className="space-y-4">
                  <div className="flex items-start gap-3 hover:bg-white/5 p-2 -m-2 rounded-lg cursor-pointer transition-colors group/link">
                    <span className="text-lg">🌋</span>
                    <div>
                      <div className="text-sm font-bold text-slate-200 group-hover/link:text-blue-400 transition-colors">Structural Geology</div>
                      <div className="text-xs text-slate-500 mt-0.5">Folds, faults, tectonics</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 hover:bg-white/5 p-2 -m-2 rounded-lg cursor-pointer transition-colors group/link">
                    <span className="text-lg">🗺️</span>
                    <div>
                      <div className="text-sm font-bold text-slate-200 group-hover/link:text-blue-400 transition-colors">Geomorphology</div>
                      <div className="text-xs text-slate-500 mt-0.5">Landforms, erosion cycles</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Quiz Hub */}
          <div className="relative group">
            <button className="flex items-center gap-1.5 h-14 text-[13.5px] font-medium tracking-normal text-[var(--text-muted)] hover:text-[var(--text)] transition-colors whitespace-nowrap">
              Quiz Hub <span className="text-[9px] opacity-60 group-hover:rotate-180 transition-transform">▼</span>
            </button>
            <div className="absolute top-[100%] left-1/2 -translate-x-1/2 w-[240px] invisible opacity-0 translate-y-4 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out bg-slate-950 border border-white/10 rounded-xl p-4 shadow-[0_24px_80px_rgba(0,0,0,0.8)] space-y-2 text-left normal-case tracking-normal">
              <a href="/pyq/" className="hover:bg-[#E6C675]/10 p-3 rounded-lg cursor-pointer transition-colors flex items-center gap-3 border border-[#E6C675]/20">
                <span>🏛️</span>
                <div>
                  <div className="text-sm font-bold text-[#E6C675]">PYQ Studio</div>
                  <div className="text-xs text-slate-400">GSI · GATE · NET · JAM</div>
                </div>
                <span className="ml-auto text-[9px] uppercase font-bold bg-[#E6C675]/20 text-[#E6C675] px-1.5 py-0.5 rounded">GSI</span>
              </a>
              <Link to="/quiz" className="hover:bg-white/5 p-3 rounded-lg cursor-pointer transition-colors flex items-center gap-3">
                <span>📝</span>
                <div>
                  <div className="text-sm font-bold text-slate-200">Topic Quiz</div>
                  <div className="text-xs text-slate-500">Practice by subject</div>
                </div>
              </Link>
              <div className="hover:bg-white/5 p-3 rounded-lg cursor-pointer transition-colors flex items-center gap-3">
                <span>⏱️</span>
                <div>
                  <div className="text-sm font-bold text-slate-200">Mock Test</div>
                  <div className="text-xs text-slate-500">Full simulation</div>
                </div>
                <span className="ml-auto text-[9px] uppercase font-bold bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded">Live</span>
              </div>
            </div>
          </div>

          {/* 3. Exam Corner */}
          <button
            onClick={() => {
              const el = document.getElementById('exams');
              el && window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: 'smooth' });
            }}
            className="h-14 flex items-center text-[13.5px] font-medium tracking-normal text-[var(--text-muted)] hover:text-[var(--text)] transition-colors whitespace-nowrap"
          >
            Exam Corner
          </button>

          {/* 4. GeoTopia Lab */}
          <div className="relative group">
            <button className="flex items-center gap-1.5 h-14 text-[13.5px] font-medium tracking-normal text-[var(--text-muted)] hover:text-[var(--text)] transition-colors whitespace-nowrap">
              GeoTopia Lab <span className="text-[9px] opacity-60 group-hover:rotate-180 transition-transform">▼</span>
            </button>
            <div className="absolute top-[100%] left-1/2 -translate-x-1/2 w-[260px] invisible opacity-0 translate-y-4 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out bg-slate-950 border border-white/10 rounded-xl p-4 shadow-[0_24px_80px_rgba(0,0,0,0.8)] space-y-2 text-left normal-case tracking-normal">
              <Link to="/lab" className="hover:bg-white/5 p-3 rounded-lg cursor-pointer transition-colors flex items-center gap-3">
                <span className="text-xl">🔬</span>
                <div>
                  <div className="text-sm font-bold text-slate-200">Experimental Hub</div>
                  <div className="text-xs text-slate-500">View all lab modules</div>
                </div>
              </Link>
              <Link to="/timescale" className="hover:bg-white/5 p-3 rounded-lg cursor-pointer transition-colors flex items-center gap-3">
                <span className="text-xl">🕰️</span>
                <div>
                  <div className="text-sm font-bold text-slate-200">Time Scale</div>
                  <div className="text-xs text-slate-500">Interactive timeline</div>
                </div>
              </Link>
              <Link to="/lab/crystallography" className="hover:bg-white/5 p-3 rounded-lg cursor-pointer transition-colors flex items-center gap-3">
                <span className="text-xl">💎</span>
                <div>
                  <div className="text-sm font-bold text-slate-200 whitespace-nowrap">Crystallography</div>
                  <div className="text-xs text-slate-500">Interactive crystal viewer</div>
                </div>
                <span className="ml-auto text-[9px] uppercase font-bold bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded">New</span>
              </Link>
            </div>
          </div>
        </div>
        </div>

        {/* Right Actions (Search, PYQ Studio, Mobile Hamburger) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            aria-label="Open search"
            onClick={() => setIsSearchOpen(true)}
            className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] hover:border-white/[0.20] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <a
            href="/pyq/"
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[var(--accent-fill)] text-[var(--on-accent)] font-semibold rounded-full text-xs tracking-normal hover:bg-[var(--accent-fill-hover)] transition-colors whitespace-nowrap"
          >
            PYQ Studio →
          </a>

          {/* Hamburger Menu Icon */}
          <button
            ref={mobileTriggerRef}
            type="button"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-slate-300 hover:text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        </div>
      </nav>

      {/* --- MOBILE DRAWER --- */}
      <div className={cn(isCleanCapture && 'invisible pointer-events-none')}>
        <MobileNavDrawer
          isOpen={!isCleanCapture && isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          triggerRef={mobileTriggerRef}
        />
      </div>

      {/* --- SCROLLING CONTENT --- */}
      <div className="relative z-10">
        {/* ACT 1: Minimal Floating Hero over unobstructed 3D scroll scene (480vh -> generous Phase 3 hold plateau) */}
        <div id="scroll-container" className="relative h-[480vh] overflow-x-clip">
          <section className={cn('sticky top-0 hero-sticky-vh flex items-start pt-[14dvh] md:items-center md:pt-0 px-5 md:px-16 lg:px-24 pointer-events-none', isCleanCapture && 'invisible')}>
            <div
              ref={heroOverlayRef}
              className="max-w-full md:max-w-xl w-full md:w-auto pointer-events-auto will-change-[opacity]"
              style={{ textShadow: '0 2px 24px rgba(4, 14, 24, 0.85)', opacity: 1 }}
            >
              <h1 className="font-display text-[clamp(1.85rem,7vw,2.5rem)] sm:text-6xl md:text-7xl font-black leading-[1.06] md:leading-[1.03] tracking-[-0.03em] text-[var(--text)] mb-3 md:mb-5">
                Study geology{' '}
                <span className="text-[var(--accent-text)]">the visual way.</span>
              </h1>
              <p className="text-[var(--text-muted)] text-sm md:text-lg leading-relaxed max-w-full md:max-w-lg mb-5 md:mb-8">
                Interactive 3D crystal labs, IUGS petrology tools, and UPSC GSI / GATE PYQs.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 md:gap-3">
                <a
                  href="/pyq/"
                  className="inline-flex items-center gap-2 px-5 md:px-6 py-2.5 md:py-3 rounded-full bg-[var(--accent-fill)] text-[var(--on-accent)] hover:bg-[var(--accent-fill-hover)] font-mono text-[11px] md:text-xs font-bold uppercase tracking-widest transition-all"
                  style={{ textShadow: 'none' }}
                >
                  Open PYQ Studio <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4" strokeWidth={2} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('research');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-2 px-5 md:px-6 py-2.5 md:py-3 rounded-full border border-white/25 bg-[rgba(7,26,43,0.35)] hover:bg-[rgba(14,42,68,0.65)] hover:border-white/40 text-[var(--text)] font-mono text-[11px] md:text-xs font-semibold uppercase tracking-widest transition-all backdrop-blur-sm"
                  style={{ textShadow: 'none' }}
                >
                  Explore 3D Labs
                </button>
              </div>
            </div>

            {/* Phase 2 Overlay — Himalayan Alpenglow Dawn (upper-third on mobile, locked on desktop >= 768px) */}
            <div
              ref={p2OverlayRef}
              aria-hidden={true}
              style={{ opacity: 0, transform: 'translate3d(0, 18px, 0)', pointerEvents: 'none' }}
              className="absolute top-[14%] md:top-[34%] left-5 right-5 md:right-auto md:left-[8%] max-w-full md:max-w-lg z-30 will-change-transform [text-shadow:0_1px_16px_rgba(248,250,252,0.85)]"
            >
              <p className="text-[11px] md:text-xs uppercase tracking-[0.2em] font-semibold text-[#1D4ED8] mb-2 md:mb-3">
                02 · 3D INTERACTIVE LABS
              </p>
              <h2 className="text-[clamp(1.85rem,7vw,2.5rem)] md:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#0F172A]">
                See structures in <span className="text-[#1D4ED8]">three dimensions.</span>
              </h2>
              <p className="text-sm md:text-lg mt-2.5 md:mt-4 leading-relaxed max-w-full md:max-w-md text-[#0F172A]">
                Rotate crystal lattices, plot stereographic projections, and inspect geological cross-sections instead of memorizing flat diagrams.
              </p>
            </div>

            {/* Phase 3 Overlay — Volcanic Dusk (upper-third on mobile, centered & locked on desktop >= 768px) */}
            <div
              ref={p3OverlayRef}
              aria-hidden={true}
              style={{ opacity: 0, transform: 'translate3d(0, 14px, 0)', pointerEvents: 'none' }}
              className="absolute top-[14%] md:top-1/2 left-5 right-5 md:right-auto md:left-[8%] max-w-full md:max-w-lg pt-0 md:pt-6 pb-0 md:pb-8 z-30 will-change-transform [text-shadow:0_2px_20px_rgba(7,26,43,0.72)]"
            >
              <p className="text-[11px] md:text-xs uppercase tracking-[0.2em] font-semibold text-[#FDBA74] mb-2 md:mb-3">
                03 · PETROLOGY &amp; PYQ STUDIO
              </p>
              <h2 className="text-[clamp(1.85rem,7vw,2.5rem)] md:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#FFFFFF]">
                From phase diagrams to <span className="text-[#F5C84C]">exam mastery.</span>
              </h2>
              <p className="text-sm md:text-lg mt-2.5 md:mt-4 leading-relaxed max-w-full md:max-w-md text-[#CBD5E1] [text-shadow:0_2px_16px_rgba(7,26,43,0.85)]">
                Trace live igneous crystallization paths and drill 10+ years of UPSC GSI, GATE, NET, and JAM questions in one workspace.
              </p>
              <a
                href="/pyq/"
                style={{ textShadow: 'none', pointerEvents: 'none' }}
                className="mt-4 md:mt-6 inline-flex items-center gap-2 rounded-full bg-[#F5C84C] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#071A2B] shadow-lg hover:bg-[#FDE047] transition-colors"
              >
                Launch GeoPYQ Studio →
              </a>
            </div>

            {/* Subtle Bottom-Center Phase Indicator for Mobile (< 768px) — ref-driven, zero React re-renders */}
            <div
              aria-hidden="true"
              className="absolute bottom-5 left-1/2 -translate-x-1/2 flex md:hidden items-center gap-3 z-20 pointer-events-none bg-[#071A2B]/55 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-white/10"
            >
              {[1, 2, 3].map((num, idx) => (
                <div key={num} className="flex items-center gap-1.5">
                  <span
                    ref={(el) => {
                      mobDotRefs.current[idx] = el;
                    }}
                    className={cn(
                      'rounded-full transition-all duration-300',
                      num === 1 ? 'w-2 h-2 bg-[#E6C675]' : 'w-1.5 h-1.5 bg-white/35'
                    )}
                  />
                  <span
                    ref={(el) => {
                      mobTextRefs.current[idx] = el;
                    }}
                    className={cn(
                      'font-mono text-[10px] tracking-[0.14em] transition-colors duration-300',
                      num === 1 ? 'text-[#F8FAFC] font-semibold' : 'text-white/45'
                    )}
                  >
                    0{num}
                  </span>
                </div>
              ))}
            </div>

            {/* Subtle Vertical Phase Progress Rail (Right Edge — Desktop >= 768px Locked, ref-driven) */}
            <div
              ref={deskRailWrapRef}
              aria-hidden="true"
              style={{ opacity: railOpacity }}
              className="absolute right-6 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-3 z-20 pointer-events-none transition-all duration-300"
            >
              {[1, 2, 3].map((num, idx) => (
                <div key={num} className="flex items-center justify-end gap-2">
                  <span
                    ref={(el) => {
                      deskTextRefs.current[idx] = el;
                    }}
                    className={cn(
                      'font-mono text-[10px] tracking-[0.16em] transition-colors duration-300',
                      num === 1 ? 'text-[#F8FAFC] font-semibold' : 'text-white/45'
                    )}
                  >
                    0{num}
                  </span>
                  <span
                    ref={(el) => {
                      deskDotRefs.current[idx] = el;
                    }}
                    className={cn(
                      'rounded-full transition-all duration-300',
                      num === 1 ? 'w-2 h-2 bg-[#E6C675]' : 'w-1.5 h-1.5 bg-white/35'
                    )}
                  />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ACT 2: Solid Night editorial canvas rising cleanly over the 3D stage (kept mounted in ?clean=1 to preserve scroll height) */}
        <div className={cn('relative z-10', isCleanCapture && 'invisible pointer-events-none')}>
          {/* Smooth 140px top transition fade */}
          <div
            aria-hidden="true"
            className="w-full h-[140px] pointer-events-none"
            style={{ background: 'linear-gradient(to bottom, transparent 0%, #071A2B 140px)' }}
          />

          <div className="bg-[var(--bg)]">
            {/* 4-Column Stripe-style Hairline Proof Strip */}
            <section aria-label="Platform highlights" className="px-6 md:px-12">
              <div className="max-w-6xl mx-auto border-y border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
                {[
                  { value: '32', label: '3D Crystal Classes' },
                  { value: 'UPSC GSI & GATE', label: 'PYQ Bank' },
                  { value: 'IUGS', label: 'QAPF Classifier' },
                  { value: '100%', label: 'Free & Interactive' },
                ].map((stat) => (
                  <div key={stat.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                    <div className="font-mono text-lg md:text-xl font-bold text-[var(--text)] tracking-[-0.02em]">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs font-mono uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Capabilities — 4 Real Tools Bento Grid */}
            <section id="research" className="py-24 px-6 md:px-12 pointer-events-auto">
              <div className="max-w-6xl mx-auto w-full space-y-12">
                <div className="max-w-2xl">
                  <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="font-mono text-[10px] uppercase tracking-[0.4em] text-[var(--accent-text)] mb-4 block"
                  >
                    Interactive Tools
                  </motion.span>
                  <motion.h2
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="font-display text-4xl md:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[var(--text)] mb-4"
                  >
                    Built for <span className="text-[var(--accent-text)]">real geology study.</span>
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.08 }}
                    className="text-[var(--text-muted)] text-sm md:text-base leading-relaxed"
                  >
                    Every tool below is live, interactive, and built around standard earth science curricula.
                  </motion.p>
                </div>

                {/* 12-column Bento Grid: 4 real clickable GeoTopia tools */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  {/* Top Row 1: PYQ Studio (7 cols) */}
                  <motion.a
                    href="/pyq/"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45 }}
                    className="group md:col-span-7 p-6 md:p-7 rounded-2xl bg-[var(--surface-1)] hover:bg-[var(--surface-2)] border border-white/[0.08] hover:border-[var(--border-gold)] transition-colors flex flex-col justify-between"
                  >
                    <div>
                      {/* Tactile MCQ Miniature */}
                      <div
                        aria-hidden="true"
                        className="h-40 overflow-hidden relative rounded-xl bg-[var(--bg-deep)] border border-white/[0.06] p-4 flex flex-col justify-between mb-6"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold bg-[var(--surface-1)] border border-[var(--border-gold)] text-[var(--accent-text)] transition-transform duration-300 ease-out group-hover:-translate-y-1 motion-reduce:transition-none">
                            UPSC GSI · GATE
                          </span>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full font-mono text-[10px] bg-white/[0.04] border border-white/[0.08] text-[var(--text-muted)] transition-transform duration-300 delay-75 ease-out group-hover:-translate-y-1 motion-reduce:transition-none">
                            Option-by-option
                          </span>
                        </div>

                        <div className="space-y-1.5 my-2">
                          <div className="h-2.5 w-4/5 rounded-full bg-white/[0.18]" />
                          <div className="h-2 w-1/2 rounded-full bg-white/[0.08]" />
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                            <span className="w-4 h-4 rounded text-[9px] font-mono font-bold flex items-center justify-center bg-white/[0.06] text-[var(--text-muted)]">A</span>
                            <div className="h-1.5 w-2/5 rounded-full bg-white/[0.14]" />
                          </div>
                          <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] transition-all duration-300 ease-out group-hover:border-emerald-400/50 group-hover:bg-emerald-400/10 motion-reduce:transition-none">
                            <div className="flex items-center gap-2.5 flex-1 min-w-0">
                              <span className="w-4 h-4 rounded text-[9px] font-mono font-bold flex items-center justify-center bg-white/[0.06] text-[var(--text-muted)] transition-colors duration-300 group-hover:bg-emerald-400/20 group-hover:text-emerald-300">B</span>
                              <div className="h-1.5 w-3/5 rounded-full bg-white/[0.18] transition-colors duration-300 group-hover:bg-emerald-300/70" />
                            </div>
                            <Check
                              className="w-3.5 h-3.5 text-emerald-400 opacity-0 scale-75 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:scale-100 motion-reduce:transition-none shrink-0"
                              strokeWidth={2.5}
                            />
                          </div>
                          <div className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06]">
                            <span className="w-4 h-4 rounded text-[9px] font-mono font-bold flex items-center justify-center bg-white/[0.06] text-[var(--text-muted)]">C</span>
                            <div className="h-1.5 w-1/3 rounded-full bg-white/[0.12]" />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2.5">
                          <Layers className="w-4 h-4 text-[var(--accent-text)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                          <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-[var(--text)]">
                            PYQ Studio
                          </h3>
                        </div>
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--accent-text)]">
                          Flagship
                        </span>
                      </div>
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-lg">
                        UPSC GSI &amp; GATE GG previous year questions explained option by option, with diagrams, NAT/MSQ support, and instant review.
                      </p>
                    </div>
                    <div className="mt-5 inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-text)] group-hover:translate-x-0.5 transition-transform">
                      Launch PYQ Studio <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                  </motion.a>

                  {/* Top Row 2: Crystallography 3D (5 cols) */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: 0.06 }}
                    className="md:col-span-5"
                  >
                    <Link
                      to="/lab/crystallography"
                      className="group h-full p-6 md:p-7 rounded-2xl bg-[var(--surface-1)] hover:bg-[var(--surface-2)] border border-white/[0.08] hover:border-white/[0.20] transition-colors flex flex-col justify-between"
                    >
                      <div>
                        {/* Rotating Stereonet + Wireframe Crystal Miniature */}
                        <div
                          aria-hidden="true"
                          className="h-40 overflow-hidden relative rounded-xl bg-[var(--bg-deep)] border border-white/[0.06] flex items-center justify-center mb-6"
                        >
                          <span className="absolute top-2.5 left-3 font-mono text-[10px] text-[var(--text-faint)] tracking-[0.06em]">
                            4/mmm · 32 classes
                          </span>
                          <svg
                            viewBox="0 0 140 140"
                            fill="none"
                            className="w-32 h-32 transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                          >
                            {/* Outer stereonet & Wulff arcs */}
                            <circle cx="70" cy="70" r="54" stroke="rgba(244,241,232,0.16)" strokeWidth="1" />
                            <ellipse cx="70" cy="70" rx="28" ry="54" stroke="rgba(244,241,232,0.09)" strokeWidth="0.9" />
                            <ellipse cx="70" cy="70" rx="54" ry="26" stroke="rgba(244,241,232,0.09)" strokeWidth="0.9" />
                            <line x1="16" y1="70" x2="124" y2="70" stroke="rgba(244,241,232,0.12)" strokeWidth="0.9" />
                            <line x1="70" y1="16" x2="70" y2="124" stroke="rgba(244,241,232,0.12)" strokeWidth="0.9" />

                            {/* Slow rotating crystal wireframe + symmetry poles */}
                            <g className="bento-crystal-spin">
                              <polygon
                                points="70,34 101,52 101,88 70,106 39,88 39,52"
                                stroke="rgba(168,186,203,0.48)"
                                strokeWidth="1.25"
                                className="transition-colors duration-300 group-hover:stroke-[rgba(244,241,232,0.78)]"
                              />
                              <line x1="70" y1="34" x2="70" y2="106" stroke="rgba(168,186,203,0.3)" strokeWidth="0.9" strokeDasharray="3 3" />
                              <line x1="39" y1="52" x2="101" y2="88" stroke="rgba(168,186,203,0.3)" strokeWidth="0.9" strokeDasharray="3 3" />
                              <line x1="101" y1="52" x2="39" y2="88" stroke="rgba(168,186,203,0.3)" strokeWidth="0.9" strokeDasharray="3 3" />
                              <polygon
                                points="70,48 89,70 70,92 51,70"
                                stroke="rgba(230,198,117,0.45)"
                                strokeWidth="1.1"
                                className="transition-colors duration-300 group-hover:stroke-[#E6C675]"
                              />
                              {/* Gold symmetry pole markers */}
                              <circle cx="70" cy="34" r="3" fill="var(--accent-text)" className="opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
                              <circle cx="70" cy="106" r="3" fill="var(--accent-text)" className="opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
                              <circle cx="39" cy="52" r="2.6" fill="var(--accent-text)" className="opacity-55 transition-opacity duration-300 group-hover:opacity-100" />
                              <circle cx="101" cy="52" r="2.6" fill="var(--accent-text)" className="opacity-55 transition-opacity duration-300 group-hover:opacity-100" />
                              <circle cx="39" cy="88" r="2.6" fill="var(--accent-text)" className="opacity-55 transition-opacity duration-300 group-hover:opacity-100" />
                              <circle cx="101" cy="88" r="2.6" fill="var(--accent-text)" className="opacity-55 transition-opacity duration-300 group-hover:opacity-100" />
                              <circle cx="70" cy="70" r="3.4" fill="var(--accent-text)" className="opacity-85 transition-opacity duration-300 group-hover:opacity-100" />
                            </g>
                          </svg>
                        </div>

                        <div className="flex items-center justify-between gap-3 mb-2">
                          <div className="flex items-center gap-2.5">
                            <Box className="w-4 h-4 text-[var(--text)] group-hover:text-[var(--accent-text)] transition-colors shrink-0" strokeWidth={1.75} aria-hidden="true" />
                            <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-[var(--text)]">
                              Crystallography 3D
                            </h3>
                          </div>
                          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                            3D Studio
                          </span>
                        </div>
                        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                          Rotate all 32 crystal classes, inspect symmetry elements, and project the live stereogram.
                        </p>
                      </div>
                      <div className="mt-5 inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text)] group-hover:text-[var(--accent-text)] group-hover:translate-x-0.5 transition-all">
                        Open Crystal Lab <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                    </Link>
                  </motion.div>

                  {/* Bottom Row 1: Petrology & QAPF Lab (6 cols) */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="md:col-span-6"
                  >
                    <Link
                      to="/lab/petrology/qapf"
                      className="group h-full p-6 md:p-7 rounded-2xl bg-[var(--surface-1)] hover:bg-[var(--surface-2)] border border-white/[0.08] hover:border-white/[0.20] transition-colors flex flex-col justify-between"
                    >
                      <div>
                        {/* IUGS QAPF Diamond Miniature */}
                        <div
                          aria-hidden="true"
                          className="h-32 overflow-hidden relative rounded-xl bg-[var(--bg-deep)] border border-white/[0.06] flex items-center justify-between gap-4 px-5 mb-5"
                        >
                          <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
                            <svg viewBox="0 0 120 120" fill="none" className="w-28 h-28">
                              {/* Outer diamond */}
                              <polygon points="60,12 106,60 60,108 14,60" stroke="rgba(244,241,232,0.34)" strokeWidth="1.2" />
                              {/* Horizontal Q/F dividers */}
                              <line x1="41.6" y1="31.2" x2="78.4" y2="31.2" stroke="rgba(244,241,232,0.16)" strokeWidth="0.9" />
                              <line x1="23.2" y1="50.4" x2="96.8" y2="50.4" stroke="rgba(244,241,232,0.22)" strokeWidth="0.9" />
                              <line x1="14" y1="60" x2="106" y2="60" stroke="rgba(244,241,232,0.24)" strokeWidth="1" />
                              <line x1="23.2" y1="69.6" x2="96.8" y2="69.6" stroke="rgba(244,241,232,0.16)" strokeWidth="0.9" />
                              <line x1="41.6" y1="88.8" x2="78.4" y2="88.8" stroke="rgba(244,241,232,0.14)" strokeWidth="0.9" />
                              {/* Feldspar ratio rays */}
                              <line x1="60" y1="12" x2="43" y2="60" stroke="rgba(244,241,232,0.15)" strokeWidth="0.9" />
                              <line x1="60" y1="12" x2="60" y2="60" stroke="rgba(244,241,232,0.18)" strokeWidth="0.9" />
                              <line x1="60" y1="12" x2="77" y2="60" stroke="rgba(244,241,232,0.15)" strokeWidth="0.9" />
                              <line x1="60" y1="108" x2="43" y2="60" stroke="rgba(244,241,232,0.12)" strokeWidth="0.9" />
                              <line x1="60" y1="108" x2="77" y2="60" stroke="rgba(244,241,232,0.12)" strokeWidth="0.9" />
                              {/* Vertex labels */}
                              <text x="60" y="9" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">Q</text>
                              <text x="7" y="63" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">A</text>
                              <text x="113" y="63" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">P</text>
                              <text x="60" y="118" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="700">F</text>
                              {/* Gliding gold plotting dot + centered pulse ring */}
                              <g className="transition-transform duration-500 ease-out group-hover:translate-x-[15px] group-hover:translate-y-[4px] motion-reduce:transition-none">
                                <circle cx="52" cy="40" r="6" fill="var(--accent-text)" className="bento-qapf-ping" />
                                <circle cx="52" cy="40" r="7" fill="var(--accent-text)" opacity="0.18" />
                                <circle cx="52" cy="40" r="3.4" fill="var(--accent-text)" stroke="var(--bg-deep)" strokeWidth="1" />
                              </g>
                            </svg>
                          </div>

                          <div className="flex flex-col items-end gap-2 min-w-0">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-md font-mono text-[11px] font-semibold bg-[var(--surface-1)] border border-[var(--border-gold)] text-[var(--accent-text)] whitespace-nowrap">
                              Q 35 · A 45 · P 20
                            </span>
                            <span className="font-mono text-[10px] text-[var(--text-muted)] text-right">
                              Granite · Field 3b
                            </span>
                            <span className="font-mono text-[10px] text-[var(--text-faint)] opacity-60 group-hover:opacity-100 transition-opacity duration-300 text-right">
                              Hover to shift → 3b/4
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-3 mb-2">
                          <div className="flex items-center gap-2.5">
                            <FlaskConical className="w-4 h-4 text-[var(--text)] group-hover:text-[var(--accent-text)] transition-colors shrink-0" strokeWidth={1.75} aria-hidden="true" />
                            <h3 className="font-display text-xl md:text-2xl font-bold tracking-[-0.02em] text-[var(--text)]">
                              Petrology &amp; QAPF Lab
                            </h3>
                          </div>
                          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--text-muted)] whitespace-nowrap">
                            IUGS Modal
                          </span>
                        </div>
                        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                          Interactive plutonic and volcanic QAPF classification following Streckeisen (1976) and Le Maitre et al. (2002).
                        </p>
                      </div>
                      <div className="mt-5 inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text)] group-hover:text-[var(--accent-text)] group-hover:translate-x-0.5 transition-all">
                        Open QAPF Lab <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                    </Link>
                  </motion.div>

                  {/* Bottom Row 2: Geological Time Scale (6 cols) */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: 0.12 }}
                    className="md:col-span-6"
                  >
                    <Link
                      to="/timescale"
                      className="group h-full p-6 md:p-7 rounded-2xl bg-[var(--surface-1)] hover:bg-[var(--surface-2)] border border-white/[0.08] hover:border-white/[0.20] transition-colors flex flex-col justify-between"
                    >
                      <div>
                        {/* Stratigraphic Timeline Bar Miniature */}
                        <div
                          aria-hidden="true"
                          className="h-32 overflow-hidden relative rounded-xl bg-[var(--bg-deep)] border border-white/[0.06] flex flex-col justify-center gap-2 px-5 mb-5"
                        >
                          {/* Top marker row (fixed height for CLS = 0) */}
                          <div className="relative h-5 w-full">
                            <div className="absolute right-[4%] bottom-0 flex flex-col items-end opacity-0 translate-y-1 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:translate-y-0 motion-reduce:transition-none">
                              <span className="font-mono text-[10px] font-semibold text-[var(--accent-text)] whitespace-nowrap leading-none mb-1">
                                66 Ma · K-Pg
                              </span>
                              <span className="w-px h-2 bg-[var(--accent-text)]/80" />
                            </div>
                          </div>

                          {/* 4-segment stratigraphic bar */}
                          <div className="relative h-10 w-full rounded-lg overflow-hidden border border-white/[0.08] flex">
                            <div className="basis-[14%] group-hover:basis-[10%] transition-all duration-500 ease-out motion-reduce:transition-none bg-slate-700/75 border-r border-[var(--bg-deep)] flex items-center justify-center overflow-hidden px-1">
                              <span className="font-mono text-[9.5px] text-slate-300/85 truncate">Hadean</span>
                            </div>
                            <div className="basis-[30%] group-hover:basis-[22%] transition-all duration-500 ease-out motion-reduce:transition-none bg-emerald-950/90 border-r border-[var(--bg-deep)] flex items-center justify-center overflow-hidden px-1">
                              <span className="font-mono text-[9.5px] text-emerald-200/75 truncate">Archean</span>
                            </div>
                            <div className="basis-[40%] group-hover:basis-[28%] transition-all duration-500 ease-out motion-reduce:transition-none bg-cyan-950/90 border-r border-[var(--bg-deep)] flex items-center justify-center overflow-hidden px-1">
                              <span className="font-mono text-[9.5px] text-cyan-200/80 truncate">Proterozoic</span>
                            </div>
                            <div className="relative basis-[16%] group-hover:basis-[40%] transition-all duration-500 ease-out motion-reduce:transition-none bg-[var(--accent-fill)]/20 group-hover:bg-[var(--accent-fill)]/32 flex items-center justify-center overflow-hidden px-1">
                              <span className="font-mono text-[9.5px] font-semibold text-[var(--accent-text)] truncate">Phanerozoic</span>
                              {/* Vertical K-Pg hairline marker inside Phanerozoic */}
                              <span className="pointer-events-none absolute right-[12%] inset-y-0 w-px bg-[var(--accent-text)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none" />
                            </div>
                          </div>

                          {/* Bottom axis labels */}
                          <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-faint)]">
                            <span>4.6 Ga</span>
                            <span>541 Ma</span>
                            <span>Present</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-3 mb-2">
                          <div className="flex items-center gap-2.5">
                            <Clock className="w-4 h-4 text-[var(--text)] group-hover:text-[var(--accent-text)] transition-colors shrink-0" strokeWidth={1.75} aria-hidden="true" />
                            <h3 className="font-display text-xl md:text-2xl font-bold tracking-[-0.02em] text-[var(--text)]">
                              Geological Time Scale
                            </h3>
                          </div>
                          <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--text-muted)] whitespace-nowrap">
                            Stratigraphy
                          </span>
                        </div>
                        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                          Explore eons, eras, and periods from the Hadean to the Holocene with extinction events, fossils, and oxygen levels.
                        </p>
                      </div>
                      <div className="mt-5 inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text)] group-hover:text-[var(--accent-text)] group-hover:translate-x-0.5 transition-all">
                        Explore Timeline <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* 3. Data Section (Contains Library, Exams, Minerals, and Footer) */}
            <div id="data">
              <ContentOverlay />
            </div>
          </div>
        </div>
      </div>

      {/* --- FIXED UI: SCROLL INDICATOR (ref-driven, zero React re-renders) --- */}
      <div
        ref={cueScrimRef}
        aria-hidden="true"
        className={cn(
          'fixed inset-x-0 bottom-0 h-[110px] z-[15] pointer-events-none transition-opacity duration-300',
          isCleanCapture && 'invisible'
        )}
        style={{ background: 'linear-gradient(to top, rgba(2, 6, 16, 0.92) 0%, rgba(2, 6, 16, 0.45) 45%, transparent 100%)', opacity: 1 }}
      />
      <div
        ref={cueLabelRef}
        aria-hidden={false}
        style={{ opacity: 0.75 }}
        className={cn(
          'fixed bottom-16 md:bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 md:gap-4 pointer-events-none transition-opacity duration-300',
          isCleanCapture && 'invisible'
        )}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-slate-300">Scroll to explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-blue-500 to-transparent animate-pulse" />
      </div>

      {/* --- FULL-SCREEN SEARCH OVERLAY --- */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[100] bg-[#071A2B]/95 backdrop-blur-xl flex flex-col items-center pt-32 px-6 animate-in fade-in duration-200">
          <div className="w-full max-w-2xl">
            <div className="flex items-center gap-4 bg-slate-900/50 border border-white/10 rounded-2xl p-4 shadow-2xl">
              <svg className="w-6 h-6 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                autoFocus
                placeholder="Search minerals, topics, PYQs, exam info..."
                className="flex-1 bg-transparent border-none text-xl text-white outline-none placeholder:text-slate-600"
              />
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setIsSearchOpen(false)}
                className="p-2 text-slate-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
              >
                ✕
              </button>
            </div>

            <p className="text-center text-slate-500 text-xs font-mono uppercase tracking-widest mt-6">
              Press ESC to close
            </p>

            <div className="mt-12">
              <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wider mb-4 border-b border-white/5 pb-2">
                Popular Searches
              </h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-300 cursor-pointer hover:bg-blue-500/20 hover:border-blue-500/50 hover:text-blue-400 transition-all">
                  GATE 2026 Syllabus
                </span>
                <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-300 cursor-pointer hover:bg-blue-500/20 hover:border-blue-500/50 hover:text-blue-400 transition-all">
                  Quartz Properties
                </span>
                <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-300 cursor-pointer hover:bg-blue-500/20 hover:border-blue-500/50 hover:text-blue-400 transition-all">
                  Bowen&apos;s Reaction Series
                </span>
                <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm text-slate-300 cursor-pointer hover:bg-blue-500/20 hover:border-blue-500/50 hover:text-blue-400 transition-all">
                  IIT JAM PYQs
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function HomePage() {
  return <App />;
}

export default function Root() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/quiz" element={<QuizTopics />} />
      <Route path="/quiz/:topicId" element={<QuizPage />} />
      <Route path="/lab" element={<GlacierLabHub />} />
      <Route path="/lab/crystallography" element={<CrystalLab />} />
      <Route path="/database" element={<MineralDatabase />} />
      <Route path="/lab/microscope" element={<VirtualMicroscope />} />
      <Route path="/lab/petrology" element={<PetrologyLab />} />
      <Route path="/lab/petrology/:toolId" element={<PetrologyLab />} />
      <Route path="/timescale" element={<TimeScale />} />
    </Routes>
  );
}
