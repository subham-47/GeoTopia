import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from './Icon';
import Logo from './Logo';
import { NAV_GROUPS, type NavItem } from '../nav/navConfig';

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

type ThemeMode = 'night' | 'paper';

declare global {
  interface Window {
    GeoTheme?: {
      get: () => ThemeMode;
      set: (mode: ThemeMode) => void;
      toggle: () => void;
    };
    GeoFeedback?: {
      open: (opts?: Record<string, unknown>) => void;
      close: () => void;
      isOpen: () => boolean;
    };
  }
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]';

function readTheme(): ThemeMode {
  if (typeof window !== 'undefined' && window.GeoTheme) {
    return window.GeoTheme.get() === 'paper' ? 'paper' : 'night';
  }
  return document.documentElement.getAttribute('data-theme') === 'paper' ? 'paper' : 'night';
}

function isRouteActive(item: NavItem, pathname: string): boolean {
  if (item.status !== 'live' || !item.href) return false;
  if (item.external) {
    return typeof window !== 'undefined' && window.location.pathname.startsWith(item.href);
  }
  if (item.href === '/quiz') {
    return pathname === '/quiz' || pathname.startsWith('/quiz/');
  }
  return pathname === item.href;
}

export default function MobileNavDrawer({
  isOpen,
  onClose,
  triggerRef,
}: MobileNavDrawerProps) {
  const { pathname } = useLocation();
  const [mounted, setMounted] = useState(isOpen);
  const [visible, setVisible] = useState(false);
  const [query, setQuery] = useState('');
  const [theme, setTheme] = useState<ThemeMode>(readTheme);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const prevPathRef = useRef(pathname);
  const wasOpenRef = useRef(false);

  // Sync theme with window.GeoTheme / html[data-theme]
  useEffect(() => {
    const sync = () => setTheme(readTheme());
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  }, []);

  // Mount/unmount with 200ms transform + opacity transition (instant under prefers-reduced-motion)
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isOpen) {
      setMounted(true);
      if (reduced) {
        setVisible(true);
        return;
      }
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }

    setVisible(false);
    if (!mounted) return;
    if (reduced) {
      setMounted(false);
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => {
      setMounted(false);
      setQuery('');
    }, 200);
    return () => window.clearTimeout(timer);
  }, [isOpen, mounted]);

  // Close on route change
  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      if (isOpen) onClose();
    }
  }, [pathname, isOpen, onClose]);

  // Lock body scroll (with scrollbar width compensation) while mounted
  useEffect(() => {
    if (!mounted) return;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [mounted]);

  // Move focus in on open; return focus to trigger on close
  useEffect(() => {
    if (isOpen && mounted) {
      wasOpenRef.current = true;
      const raf = requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });
      return () => cancelAnimationFrame(raf);
    }
    if (!isOpen && wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef?.current?.focus();
    }
  }, [isOpen, mounted, triggerRef]);

  // Focus trap (Tab / Shift+Tab) and Esc to close
  useEffect(() => {
    if (!isOpen || !mounted) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;

      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (!active || active === first || !dialogRef.current.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !dialogRef.current.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, mounted, onClose]);

  const applyTheme = (mode: ThemeMode) => {
    if (window.GeoTheme) {
      window.GeoTheme.set(mode);
    } else {
      document.documentElement.setAttribute('data-theme', mode);
    }
    setTheme(mode);
  };

  // Client-side live filter across all groups
  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return NAV_GROUPS;
    return NAV_GROUPS.map((group) => {
      const groupMatches = group.label.toLowerCase().includes(q);
      const items = groupMatches
        ? group.items
        : group.items.filter(
            (item) =>
              item.label.toLowerCase().includes(q) ||
              item.description.toLowerCase().includes(q) ||
              (item.meta ? item.meta.toLowerCase().includes(q) : false)
          );
      return { ...group, items };
    }).filter((group) => group.items.length > 0);
  }, [query]);

  if (!mounted) return null;

  const isHomeActive = pathname === '/';

  const renderSoonBadge = () => (
    <span className="font-display text-xs font-medium px-2 py-0.5 rounded-[var(--r-md)] bg-[var(--surface-2)] border border-[var(--border)] text-[var(--text-muted)] shrink-0">
      Soon
    </span>
  );

  const renderFeatureItem = (item: NavItem) => {
    const active = isRouteActive(item, pathname);
    const sharedClass = `relative overflow-hidden flex items-start gap-3.5 min-h-[44px] p-3.5 rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface-1)] hover:bg-[var(--surface-2)] transition-colors ${FOCUS_RING}`;
    const content = (
      <>
        {active && (
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--accent-fill)]"
          />
        )}
        <span className="w-10 h-10 rounded-[var(--r-md)] bg-[var(--accent-fill)] text-[var(--on-accent)] flex items-center justify-center shrink-0 mt-0.5">
          <Icon name={item.icon} className="w-5 h-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center justify-between gap-2">
            <span
              className={`font-display text-base font-semibold leading-snug ${
                active ? 'text-[var(--accent-text)]' : 'text-[var(--text)]'
              }`}
            >
              {item.label}
            </span>
            <Icon name="chevron-right" className="w-4 h-4 text-[var(--text-muted)]" />
          </span>
          <span className="block font-[family-name:var(--font-body)] text-[13px] text-[var(--text-muted)] mt-0.5 leading-snug">
            {item.description}
          </span>
          {item.meta && (
            <span className="block font-mono text-xs text-[var(--text-muted)] mt-1.5 tracking-tight">
              {item.meta}
            </span>
          )}
        </span>
      </>
    );

    if (item.external && item.href) {
      return (
        <a
          href={item.href}
          onClick={onClose}
          aria-current={active ? 'page' : undefined}
          className={sharedClass}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        to={item.href ?? '/'}
        onClick={onClose}
        aria-current={active ? 'page' : undefined}
        className={sharedClass}
      >
        {content}
      </Link>
    );
  };

  const renderTileItem = (item: NavItem) => {
    const active = isRouteActive(item, pathname);
    const baseClass = `relative overflow-hidden flex flex-col justify-between min-h-[88px] p-3.5 rounded-[var(--r-md)] border border-[var(--border)] ${
      active ? 'bg-[var(--surface-2)]' : 'bg-[var(--surface-1)]'
    }`;

    if (item.status === 'soon' || !item.href) {
      return (
        <div
          aria-disabled="true"
          className={`${baseClass} opacity-65 cursor-default select-none`}
        >
          <div className="flex items-center justify-between gap-2">
            <Icon name={item.icon} className="w-5 h-5 text-[var(--text-muted)]" />
            {renderSoonBadge()}
          </div>
          <div className="mt-3">
            <div className="font-display text-[15px] font-semibold text-[var(--text)] leading-snug">
              {item.label}
            </div>
            <div className="font-[family-name:var(--font-body)] text-xs text-[var(--text-muted)] mt-0.5 leading-snug">
              {item.description}
            </div>
          </div>
        </div>
      );
    }

    const inner = (
      <>
        {active && (
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--accent-fill)]"
          />
        )}
        <div className="flex items-center justify-between gap-2">
          <Icon
            name={item.icon}
            className={`w-5 h-5 ${active ? 'text-[var(--accent-text)]' : 'text-[var(--text-muted)]'}`}
          />
          <Icon
            name="chevron-right"
            className={`w-4 h-4 ${active ? 'text-[var(--accent-text)]' : 'text-[var(--text-muted)]'}`}
          />
        </div>
        <div className="mt-3 min-w-0">
          <div
            className={`font-display text-[15px] font-semibold leading-snug ${
              active ? 'text-[var(--accent-text)]' : 'text-[var(--text)]'
            }`}
          >
            {item.label}
          </div>
          <div className="font-[family-name:var(--font-body)] text-xs text-[var(--text-muted)] mt-0.5 leading-snug">
            {item.description}
          </div>
        </div>
      </>
    );

    const interactiveClass = `${baseClass} hover:bg-[var(--surface-2)] transition-colors ${FOCUS_RING}`;

    return item.external ? (
      <a
        href={item.href}
        onClick={onClose}
        aria-current={active ? 'page' : undefined}
        className={interactiveClass}
      >
        {inner}
      </a>
    ) : (
      <Link
        to={item.href}
        onClick={onClose}
        aria-current={active ? 'page' : undefined}
        className={interactiveClass}
      >
        {inner}
      </Link>
    );
  };

  const renderListRow = (item: NavItem) => {
    const active = isRouteActive(item, pathname);
    const baseClass = `relative overflow-hidden flex items-center gap-3.5 min-h-[44px] p-3.5 rounded-[var(--r-md)] border border-[var(--border)] ${
      active ? 'bg-[var(--surface-2)]' : 'bg-[var(--surface-1)]'
    }`;

    if (item.status === 'live' && item.action === 'feedback') {
      return (
        <button
          type="button"
          onClick={() => {
            onClose();
            window.GeoFeedback?.open({
              source: 'GeoTopia',
              title: 'Send feedback',
              qid: 'GENERAL',
              contextLabel: `GeoTopia · ${pathname}`,
              reportTypes: ['Bug or error', 'Wrong geology data', 'UI / layout issue', 'Suggestion'],
              triggerEl: triggerRef?.current ?? undefined,
            });
          }}
          className={`w-full text-left ${baseClass} hover:bg-[var(--surface-2)] transition-colors ${FOCUS_RING}`}
        >
          <Icon name={item.icon} className="w-5 h-5 text-[var(--text-muted)]" />
          <span className="min-w-0 flex-1">
            <span className="block font-display text-[15px] font-semibold text-[var(--text)] leading-snug">
              {item.label}
            </span>
            <span className="block font-[family-name:var(--font-body)] text-[13px] text-[var(--text-muted)] leading-snug">
              {item.description}
            </span>
          </span>
          <Icon name="chevron-right" className="w-4 h-4 text-[var(--text-muted)]" />
        </button>
      );
    }

    if (item.status === 'soon' || !item.href) {
      return (
        <div
          aria-disabled="true"
          className={`${baseClass} opacity-65 cursor-default select-none`}
        >
          <Icon name={item.icon} className="w-5 h-5 text-[var(--text-muted)]" />
          <div className="min-w-0 flex-1">
            <div className="font-display text-[15px] font-semibold text-[var(--text)] leading-snug">
              {item.label}
            </div>
            <div className="font-[family-name:var(--font-body)] text-[13px] text-[var(--text-muted)] leading-snug">
              {item.description}
            </div>
          </div>
          {renderSoonBadge()}
        </div>
      );
    }

    const inner = (
      <>
        {active && (
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--accent-fill)]"
          />
        )}
        <Icon
          name={item.icon}
          className={`w-5 h-5 ${active ? 'text-[var(--accent-text)]' : 'text-[var(--text-muted)]'}`}
        />
        <div className="min-w-0 flex-1">
          <div
            className={`font-display text-[15px] font-semibold leading-snug ${
              active ? 'text-[var(--accent-text)]' : 'text-[var(--text)]'
            }`}
          >
            {item.label}
          </div>
          <div className="font-[family-name:var(--font-body)] text-[13px] text-[var(--text-muted)] leading-snug">
            {item.description}
          </div>
        </div>
        <Icon
          name="chevron-right"
          className={`w-4 h-4 ${active ? 'text-[var(--accent-text)]' : 'text-[var(--text-muted)]'}`}
        />
      </>
    );

    const interactiveClass = `${baseClass} hover:bg-[var(--surface-2)] transition-colors ${FOCUS_RING}`;

    return item.external ? (
      <a
        href={item.href}
        onClick={onClose}
        aria-current={active ? 'page' : undefined}
        className={interactiveClass}
      >
        {inner}
      </a>
    ) : (
      <Link
        to={item.href}
        onClick={onClose}
        aria-current={active ? 'page' : undefined}
        className={interactiveClass}
      >
        {inner}
      </Link>
    );
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Main menu"
      className={`md:hidden fixed inset-0 z-[60] h-[100dvh] w-full flex flex-col overflow-x-hidden bg-[var(--bg)] text-[var(--text)] transition-[transform,opacity] duration-200 ease-out motion-reduce:transition-none ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
      }`}
    >
      {/* Header: shared Logo + Close (no duplicate search icon) */}
      <header className="shrink-0 px-4 py-3 flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg)]">
        <Link
          to="/"
          onClick={onClose}
          className={`group inline-flex items-center min-h-[44px] pr-2 rounded-[var(--r-md)] ${FOCUS_RING}`}
        >
          <Logo size="md" />
        </Link>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close main menu"
          className={`min-w-[44px] min-h-[44px] rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface-1)] hover:bg-[var(--surface-2)] flex items-center justify-center text-[var(--text-muted)] ${FOCUS_RING}`}
        >
          <Icon name="close" className="w-5 h-5" />
        </button>
      </header>

      {/* Single live search field */}
      <div className="shrink-0 px-4 pt-3 pb-2 bg-[var(--bg)]">
        <label htmlFor="mobile-nav-search" className="sr-only">
          Filter navigation items
        </label>
        <div className="relative flex items-center">
          <span className="pointer-events-none absolute left-3.5 text-[var(--text-muted)]">
            <Icon name="search" className="w-[18px] h-[18px]" />
          </span>
          <input
            ref={searchInputRef}
            id="mobile-nav-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tools, labs, reference…"
            autoComplete="off"
            className={`w-full min-h-[44px] pl-10 pr-11 rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface-1)] font-[family-name:var(--font-body)] text-base text-[var(--text)] placeholder:text-[var(--text-muted)] ${FOCUS_RING}`}
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                searchInputRef.current?.focus();
              }}
              aria-label="Clear search"
              className={`absolute right-0 min-w-[44px] min-h-[44px] flex items-center justify-center text-[var(--text-muted)] rounded-[var(--r-md)] ${FOCUS_RING}`}
            >
              <Icon name="close" className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Main Navigation */}
      <nav
        aria-label="Main"
        className="flex-1 overflow-y-auto overflow-x-hidden px-4 pt-3 pb-6 space-y-5"
        style={{ scrollbarGutter: 'stable' }}
      >
        {filteredGroups.length === 0 ? (
          <div className="p-6 rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface-1)] text-center">
            <p className="font-display text-[15px] font-semibold text-[var(--text)]">
              No matching pages
            </p>
            <p className="font-[family-name:var(--font-body)] text-[13px] text-[var(--text-muted)] mt-1">
              Try a different keyword such as PYQ, Crystal, or Time Scale.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                searchInputRef.current?.focus();
              }}
              className={`mt-3 min-h-[44px] px-4 rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--surface-2)] font-display text-sm font-medium text-[var(--text)] ${FOCUS_RING}`}
            >
              Clear filter
            </button>
          </div>
        ) : (
          filteredGroups.map((group) => (
            <section key={group.id} aria-labelledby={`mobile-nav-group-${group.id}`}>
              <h2
                id={`mobile-nav-group-${group.id}`}
                className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] mb-2.5"
              >
                {group.label}
              </h2>

              {group.layout === 'tiles' ? (
                <ul className="grid grid-cols-2 gap-2.5 list-none m-0 p-0">
                  {group.items.map((item) => (
                    <li key={item.id} className="min-w-0">
                      {renderTileItem(item)}
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="space-y-2 list-none m-0 p-0">
                  {group.items.map((item) => (
                    <li key={item.id} className="min-w-0">
                      {group.layout === 'practice' && item.id === 'pyq-studio'
                        ? renderFeatureItem(item)
                        : renderListRow(item)}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))
        )}
      </nav>

      {/* Sticky Footer: Paper/Night Segmented Control + Home */}
      <footer className="shrink-0 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] bg-[var(--surface-1)] border-t border-[var(--border)] flex items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Color theme"
          className="inline-flex p-1 rounded-[var(--r-md)] bg-[var(--surface-2)] border border-[var(--border)]"
        >
          <button
            type="button"
            onClick={() => applyTheme('paper')}
            aria-pressed={theme === 'paper'}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-[var(--r-md)] font-display text-sm font-medium border transition-colors ${FOCUS_RING} ${
              theme === 'paper'
                ? 'bg-[var(--bg)] text-[var(--text)] border-[var(--border)]'
                : 'border-transparent text-[var(--text-muted)]'
            }`}
          >
            <Icon name="sun" className="w-4 h-4 text-[var(--text-muted)]" />
            <span>Paper</span>
          </button>
          <button
            type="button"
            onClick={() => applyTheme('night')}
            aria-pressed={theme === 'night'}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-[var(--r-md)] font-display text-sm font-medium border transition-colors ${FOCUS_RING} ${
              theme === 'night'
                ? 'bg-[var(--bg)] text-[var(--text)] border-[var(--border)]'
                : 'border-transparent text-[var(--text-muted)]'
            }`}
          >
            <Icon name="moon" className="w-4 h-4 text-[var(--text-muted)]" />
            <span>Night</span>
          </button>
        </div>

        <Link
          to="/"
          onClick={onClose}
          aria-current={isHomeActive ? 'page' : undefined}
          className={`relative overflow-hidden inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-[var(--r-md)] border border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--surface-2)] font-display text-sm font-medium transition-colors ${FOCUS_RING} ${
            isHomeActive ? 'text-[var(--accent-text)]' : 'text-[var(--text)]'
          }`}
        >
          {isHomeActive && (
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--accent-fill)]"
            />
          )}
          <Icon
            name="home"
            className={`w-4 h-4 ${isHomeActive ? 'text-[var(--accent-text)]' : 'text-[var(--text-muted)]'}`}
          />
          <span>Home</span>
        </Link>
      </footer>
    </div>
  );
}
