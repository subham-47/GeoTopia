import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Box,
  ChevronRight,
  Clock,
  Database,
  FlaskConical,
  Home,
  Layers,
  Microscope,
  Moon,
  Search,
  Sun,
  Triangle,
} from 'lucide-react';
import {
  EXAM_FEATURED,
  EXAM_SECONDARY,
  LAB_TILES,
  REFERENCE_ITEMS,
  type NavIconKey,
  type NavItem,
} from '../config/navigation';

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
  onOpenFeedback?: () => void;
}

type ThemeMode = 'night' | 'paper';

declare global {
  interface Window {
    GeoTheme?: {
      get: () => ThemeMode;
      set: (mode: ThemeMode) => void;
      toggle: () => void;
    };
  }
}

function NavIcon({ name, className = 'w-[18px] h-[18px]' }: { name: NavIconKey; className?: string }) {
  const props = { className, strokeWidth: 1.75, 'aria-hidden': true as const };
  switch (name) {
    case 'pyq':
      return <BookOpen {...props} />;
    case 'quiz':
      return <Layers {...props} />;
    case 'crystal':
      return <Box {...props} />;
    case 'qapf':
      return <Triangle {...props} />;
    case 'microscope':
      return <Microscope {...props} />;
    case 'petrology':
      return <FlaskConical {...props} />;
    case 'timescale':
      return <Clock {...props} />;
    case 'database':
      return <Database {...props} />;
  }
}

function readTheme(): ThemeMode {
  return document.documentElement.getAttribute('data-theme') === 'paper' ? 'paper' : 'night';
}

export default function MobileNavDrawer({
  isOpen,
  onClose,
  onOpenSearch,
  onOpenFeedback,
}: MobileNavDrawerProps) {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState<ThemeMode>(readTheme);

  // Stay in sync with window.GeoTheme across tabs and other toggles
  useEffect(() => {
    const sync = () => setTheme(readTheme());
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  }, []);

  // Lock background scroll & close on Escape while drawer is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const applyTheme = (mode: ThemeMode) => {
    if (window.GeoTheme) {
      window.GeoTheme.set(mode);
    } else {
      document.documentElement.setAttribute('data-theme', mode);
    }
    setTheme(mode);
  };

  const liveSecondaryExams = EXAM_SECONDARY.filter((i) => i.status === 'live');
  const liveLabs = LAB_TILES.filter((i) => i.status === 'live').slice(0, 4);
  const liveRefs = REFERENCE_ITEMS.filter((i) => i.status === 'live');

  const isActive = (item: NavItem) => !item.external && pathname === item.href;

  return (
    <aside
      aria-label="Mobile navigation"
      aria-hidden={!isOpen}
      className={`md:hidden fixed top-[68px] left-0 w-full h-[calc(100dvh-68px)] z-40 flex flex-col bg-[var(--bg)] text-[var(--text)] border-t border-[var(--border)] transition-transform duration-200 ease-out ${
        isOpen ? 'translate-x-0 pointer-events-auto' : '-translate-x-full pointer-events-none'
      }`}
    >
      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-5 pt-4 pb-6 space-y-6">
        {/* Unified Search Bar */}
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenSearch();
          }}
          className="w-full min-h-[44px] px-3.5 rounded-[10px] bg-[var(--surface-1)] border border-[var(--border)] flex items-center gap-3 text-left text-sm text-[var(--text-faint)] hover:border-[var(--border-strong)] transition-colors"
        >
          <Search className="w-4 h-4 shrink-0 text-[var(--text-faint)]" strokeWidth={1.75} />
          <span className="truncate">Search questions, minerals, tools…</span>
        </button>

        {/* Section 1: Exam Practice */}
        <section>
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-faint)] mb-2.5">
            Exam Practice
          </div>

          <a
            href={EXAM_FEATURED.href}
            onClick={onClose}
            className="block rounded-[14px] p-4 bg-[var(--surface-1)] border border-[var(--border-gold)] hover:bg-[var(--surface-2)] transition-colors shadow-[var(--shadow-1)]"
          >
            <div className="flex items-start gap-3">
              <span className="w-9 h-9 rounded-[10px] bg-[var(--accent-fill)] text-[var(--on-accent)] flex items-center justify-center shrink-0">
                <NavIcon name={EXAM_FEATURED.icon} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-semibold text-base text-[var(--text)]">
                    {EXAM_FEATURED.label}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[var(--accent-text)] shrink-0" strokeWidth={2} />
                </div>
                <p className="text-xs text-[var(--text-muted)] mt-0.5 leading-snug">
                  {EXAM_FEATURED.subtitle}
                </p>
                {EXAM_FEATURED.badges && (
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {EXAM_FEATURED.badges.map((badge) => (
                      <span
                        key={badge}
                        className="font-mono text-[10px] font-medium px-2 py-0.5 rounded-full bg-[var(--surface-sunken)] border border-[var(--border)] text-[var(--accent-text)]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </a>

          {liveSecondaryExams.length > 0 && (
            <div className="mt-2 space-y-1">
              {liveSecondaryExams.map((item) => (
                <Link
                  key={item.id}
                  to={item.href}
                  onClick={onClose}
                  className={`flex items-center gap-3 min-h-[44px] px-3 py-2 rounded-[10px] border transition-colors ${
                    isActive(item)
                      ? 'bg-[var(--surface-2)] border-[var(--border-gold)] text-[var(--accent-text)]'
                      : 'border-transparent hover:bg-[var(--surface-1)] text-[var(--text)]'
                  }`}
                >
                  <NavIcon name={item.icon} className="w-[18px] h-[18px] text-[var(--text-muted)] shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium leading-tight">{item.label}</div>
                    <div className="text-xs text-[var(--text-faint)] truncate">{item.subtitle}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[var(--text-faint)] shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Section 2: Interactive Labs (2-col grid, scales cleanly to Lab Hub) */}
        <section>
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-faint)]">
              Interactive Labs
            </span>
            <Link
              to="/lab"
              onClick={onClose}
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-text)] hover:underline"
            >
              All Labs
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {liveLabs.map((lab) => {
              const active = isActive(lab);
              return (
                <Link
                  key={lab.id}
                  to={lab.href}
                  onClick={onClose}
                  className={`flex flex-col justify-between p-3.5 rounded-[12px] min-h-[84px] border transition-colors ${
                    active
                      ? 'bg-[var(--surface-2)] border-[var(--border-gold)]'
                      : 'bg-[var(--surface-1)] border-[var(--border)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-[8px] bg-[var(--surface-sunken)] border border-[var(--border)] flex items-center justify-center text-[var(--accent-text)]">
                      <NavIcon name={lab.icon} className="w-4 h-4" />
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-[var(--text-faint)]" />
                  </div>
                  <div className="mt-2.5">
                    <div className="font-display font-semibold text-sm text-[var(--text)] leading-tight">
                      {lab.label}
                    </div>
                    <div className="text-[11px] text-[var(--text-faint)] mt-0.5 leading-snug line-clamp-1">
                      {lab.subtitle}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Section 3: Reference */}
        <section>
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-faint)] mb-2">
            Reference
          </div>
          <div className="rounded-[12px] bg-[var(--surface-1)] border border-[var(--border)] divide-y divide-[var(--border)] overflow-hidden">
            {liveRefs.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.id}
                  to={item.href}
                  onClick={onClose}
                  className={`flex items-center gap-3 min-h-[48px] px-3.5 py-2.5 transition-colors ${
                    active
                      ? 'bg-[var(--surface-2)] text-[var(--accent-text)]'
                      : 'hover:bg-[var(--surface-2)] text-[var(--text)]'
                  }`}
                >
                  <NavIcon name={item.icon} className="w-[18px] h-[18px] text-[var(--text-muted)] shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium leading-tight">{item.label}</div>
                    <div className="text-xs text-[var(--text-faint)] truncate">{item.subtitle}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[var(--text-faint)] shrink-0" />
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      {/* Sticky Utility Footer (Paper / Night + Home / Feedback) */}
      <div className="shrink-0 px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] bg-[var(--surface-1)] border-t border-[var(--border)] flex items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Theme mode"
          className="inline-flex p-1 rounded-[10px] bg-[var(--surface-sunken)] border border-[var(--border)]"
        >
          <button
            type="button"
            onClick={() => applyTheme('paper')}
            aria-pressed={theme === 'paper'}
            className={`inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-[7px] text-xs font-semibold transition-colors ${
              theme === 'paper'
                ? 'bg-[var(--accent-fill)] text-[var(--on-accent)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >
            <Sun className="w-3.5 h-3.5" strokeWidth={1.75} />
            Paper
          </button>
          <button
            type="button"
            onClick={() => applyTheme('night')}
            aria-pressed={theme === 'night'}
            className={`inline-flex items-center gap-1.5 px-3 min-h-[34px] rounded-[7px] text-xs font-semibold transition-colors ${
              theme === 'night'
                ? 'bg-[var(--accent-fill)] text-[var(--on-accent)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >
            <Moon className="w-3.5 h-3.5" strokeWidth={1.75} />
            Night
          </button>
        </div>

        {onOpenFeedback ? (
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenFeedback();
            }}
            className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-[10px] border border-[var(--border-strong)] text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors"
          >
            Feedback
          </button>
        ) : (
          <Link
            to="/"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 min-h-[40px] rounded-[10px] border border-[var(--border-strong)] text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors"
          >
            <Home className="w-3.5 h-3.5" strokeWidth={1.75} />
            Home
          </Link>
        )}
      </div>
    </aside>
  );
}
