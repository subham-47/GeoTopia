import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Sun,
  Moon,
  Download,
  RotateCcw,
  AlertTriangle,
  AlertCircle,
  Upload,
  PanelRightClose,
  PanelRightOpen,
  ChevronRight,
  Scale,
} from 'lucide-react';
import { QapfField, RockMode } from './dataset';
import { classifyQapf, InputMode, ModalInput, normalizeModalInput } from './math';
import { parseBatchCsv, exportBatchToCsv, BatchRow, BatchError } from './batch';
import { exportPngFromSvg, exportSvgElement } from './export';
import QapfSvg, { LabelLayerMode } from './QapfSvg';
import Inspector from './Inspector';
import QuizPanel from './QuizPanel';

type TabId = 'plotter' | 'inspector' | 'quiz' | 'batch';

interface QapfStudioProps {
  onBackToPetrology: () => void;
  onBackToLab: () => void;
}

const DEFAULT_RAW: ModalInput = { Q: 26, A: 17, P: 43, F: 0, M: 14 }; // Sums cleanly to 100%
const SAMPLE_CSV = `Sample,Q,A,P,F,M
SG-01,28,34,28,0,10
MD-02,10,20,52,0,18
NS-03,0,50,4,32,14
UM-04,0,2,6,0,92`;

export default function QapfStudio({ onBackToPetrology, onBackToLab }: QapfStudioProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const panelScrollRef = useRef<HTMLDivElement | null>(null);

  const [theme, setTheme] = useState<'dark' | 'paper'>('dark');
  const [mode, setMode] = useState<RockMode>('plutonic');
  const [inputMode, setInputMode] = useState<InputMode>('raw');
  const [labelMode, setLabelMode] = useState<LabelLayerMode>('full');
  const [tab, setTab] = useState<TabId>('plotter');
  const [panelOpen, setPanelOpen] = useState(true);
  const [modal, setModal] = useState<ModalInput>(DEFAULT_RAW);
  const [selectedField, setSelectedField] = useState<QapfField | null>(null);
  const [quizHighlight, setQuizHighlight] = useState<string | null>(null);
  const [csvText, setCsvText] = useState<string>(SAMPLE_CSV);
  const [batchRows, setBatchRows] = useState<BatchRow[]>([]);
  const [batchErrors, setBatchErrors] = useState<BatchError[]>([]);

  const isDark = theme === 'dark';
  const result = useMemo(() => classifyQapf(modal, mode, inputMode), [modal, mode, inputMode]);
  const activeField = selectedField ?? result.field;

  // Reset side-panel scroll position cleanly when switching tabs so headings are never clipped
  useEffect(() => {
    if (panelScrollRef.current) panelScrollRef.current.scrollTop = 0;
  }, [tab]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === '1') setTab('plotter');
      else if (e.key === '2') setTab('inspector');
      else if (e.key === '3') setTab('quiz');
      else if (e.key === '4') setTab('batch');
      else if (e.key === ']') setPanelOpen((v) => !v);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Only plot reticle when coordinates exist AND sample is QAPF-eligible
  const markerPos = useMemo(() => {
    if (!result.canClassify || !result.coordinates) return null;
    const c = result.coordinates;
    const val = c.half === 'APF' ? -c.normF : c.normQ;
    return { val, pRatio: c.pRatio ?? 50 };
  }, [result]);

  const updateModal = (key: keyof ModalInput, raw: number) => {
    const val = Math.min(100, Math.max(0, Number.isFinite(raw) ? raw : 0));
    setSelectedField(null);
    setModal((prev) => {
      if (key === 'Q' && val > 0) return { ...prev, Q: val, F: 0 };
      if (key === 'F' && val > 0) return { ...prev, F: val, Q: 0 };
      return { ...prev, [key]: val };
    });
  };

  const handleSwitchInputMode = (nextMode: InputMode) => {
    setInputMode(nextMode);
    setModal((prev) => normalizeModalInput(prev, nextMode));
  };

  const handlePlotFromDiagram = (pt: { Q: number; A: number; P: number; F: number }) => {
    setSelectedField(null);
    setModal((prev) => {
      if (inputMode === 'normalized') {
        return { ...prev, ...pt };
      }
      // In raw mode, scale felsics to fit remaining (100 - M') so total stays valid at 100%
      const felsicBudget = Math.max(0, 100 - prev.M);
      const scale = felsicBudget / 100;
      return {
        ...prev,
        Q: +(pt.Q * scale).toFixed(1),
        A: +(pt.A * scale).toFixed(1),
        P: +(pt.P * scale).toFixed(1),
        F: +(pt.F * scale).toFixed(1),
      };
    });
  };

  const handleRunBatch = () => {
    const { rows, errors } = parseBatchCsv(csvText, mode);
    setBatchRows(rows);
    setBatchErrors(errors);
  };

  const shellBg = isDark ? 'bg-[#0B0E14] text-[#F1F5F9]' : 'bg-[#F8F7F4] text-[#18181B]';
  const chromeBg = isDark ? 'bg-[#11151E] border-[#1F2633]' : 'bg-white border-[#E2E0D8]';
  const divider = isDark ? 'border-[#1F2633]' : 'border-[#E2E0D8]';
  const mutedText = isDark ? 'text-[#94A3B8]' : 'text-[#52525B]';
  const accentText = isDark ? 'text-[#38BDF8]' : 'text-[#0284C7]';

  const coords = result.coordinates;
  const fmtPct = (v: number | null | undefined) => (v !== null && v !== undefined ? `${v.toFixed(1)}%` : '—');

  return (
    <div className={`flex h-screen flex-col overflow-hidden transition-colors duration-200 ${shellBg}`}>
      {/* SINGLE UNIFIED 48px WORKSTATION HEADER */}
      <header className={`flex h-12 shrink-0 items-center justify-between gap-3 border-b px-4 ${chromeBg}`}>
        <nav className="flex items-center gap-1.5 text-xs">
          <button
            onClick={onBackToLab}
            className={`font-semibold tracking-tight transition hover:underline ${
              isDark ? 'text-[#F1F5F9]' : 'text-[#18181B]'
            }`}
          >
            GeoTopia
          </button>
          <ChevronRight className="h-3.5 w-3.5 opacity-40" />
          <button onClick={onBackToPetrology} className={`transition hover:underline ${mutedText}`}>
            Petrology
          </button>
          <ChevronRight className="h-3.5 w-3.5 opacity-40" />
          <span className={`font-mono font-semibold ${accentText}`}>QAPF</span>
        </nav>

        <div className="flex items-center gap-2.5">
          {/* Rock Mode */}
          <div className={`flex rounded-md border p-0.5 ${isDark ? 'border-[#1F2633] bg-[#0B0E14]' : 'border-[#E2E0D8] bg-[#F8F7F4]'}`}>
            {(['plutonic', 'volcanic'] as RockMode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`rounded px-3 py-1 text-xs font-medium capitalize transition ${
                  mode === m
                    ? isDark
                      ? 'bg-[#1E293B] text-[#38BDF8]'
                      : 'bg-white text-[#18181B] shadow-sm'
                    : mutedText
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          {/* Label Layer Mode */}
          <div className={`hidden rounded-md border p-0.5 md:flex ${isDark ? 'border-[#1F2633] bg-[#0B0E14]' : 'border-[#E2E0D8] bg-[#F8F7F4]'}`}>
            {(
              [
                { id: 'full', label: 'Labels' },
                { id: 'numbers', label: 'Field IDs' },
                { id: 'none', label: 'No Labels' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                onClick={() => setLabelMode(opt.id)}
                className={`rounded px-2.5 py-1 text-[11px] font-medium transition ${
                  labelMode === opt.id
                    ? isDark
                      ? 'bg-[#1E293B] text-[#F1F5F9]'
                      : 'bg-white text-[#18181B] shadow-sm'
                    : mutedText
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => exportSvgElement(svgRef.current)}
            className={`hidden items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[11px] transition sm:flex ${
              isDark
                ? 'border-[#1F2633] text-[#94A3B8] hover:border-[#38BDF8] hover:text-[#F1F5F9]'
                : 'border-[#E2E0D8] text-[#52525B] hover:border-[#18181B] hover:text-[#18181B]'
            }`}
            title="Export Vector SVG"
          >
            <Download className="h-3 w-3" /> SVG
          </button>
          <button
            onClick={() => exportPngFromSvg(svgRef.current, isDark ? '#0B0E14' : '#FFFFFF', 3)}
            className={`hidden items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[11px] transition sm:flex ${
              isDark
                ? 'border-[#1F2633] text-[#94A3B8] hover:border-[#38BDF8] hover:text-[#F1F5F9]'
                : 'border-[#E2E0D8] text-[#52525B] hover:border-[#18181B] hover:text-[#18181B]'
            }`}
            title="Export 3× High-Res PNG"
          >
            <Download className="h-3 w-3" /> PNG
          </button>
          <button
            onClick={() => setTheme(isDark ? 'paper' : 'dark')}
            className={`flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium transition ${
              isDark
                ? 'border-[#1F2633] text-[#CBD5E1] hover:border-[#38BDF8]'
                : 'border-[#E2E0D8] text-[#18181B] hover:border-[#18181B]'
            }`}
            title="Toggle Dark / Archival Paper Theme"
          >
            {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            <span className="hidden md:inline">{isDark ? 'Paper' : 'Dark'}</span>
          </button>
          <button
            onClick={() => setPanelOpen((v) => !v)}
            className={`rounded-md border p-1.5 transition ${
              isDark
                ? 'border-[#1F2633] text-[#94A3B8] hover:text-[#F1F5F9]'
                : 'border-[#E2E0D8] text-[#52525B] hover:text-[#18181B]'
            }`}
            title={panelOpen ? 'Collapse Panel (])' : 'Expand Panel (])'}
          >
            {panelOpen ? <PanelRightClose className="h-3.5 w-3.5" /> : <PanelRightOpen className="h-3.5 w-3.5" />}
          </button>
        </div>
      </header>

      {/* FULL-VIEWPORT WORKSPACE */}
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        {/* Left: Primary QAPF Canvas */}
        <main className="relative min-h-[420px] flex-1 p-1.5 lg:min-h-0">
          <QapfSvg
            svgRef={svgRef}
            mode={mode}
            theme={theme}
            labelMode={labelMode}
            activeFieldId={tab === 'quiz' ? quizHighlight : activeField?.id ?? null}
            markerPos={markerPos}
            batchRows={batchRows}
            blindMode={tab === 'quiz' && !quizHighlight}
            onPlotPoint={handlePlotFromDiagram}
            onSelectField={(f) => {
              setSelectedField(f);
              setTab('inspector');
              setPanelOpen(true);
            }}
          />
        </main>

        {/* Right: Collapsible Workstation Panel */}
        {panelOpen && (
          <aside className={`flex w-full shrink-0 flex-col border-t lg:w-[415px] lg:border-l lg:border-t-0 ${chromeBg}`}>
            <div className={`grid shrink-0 grid-cols-4 border-b px-2 ${divider}`}>
              {(['plotter', 'inspector', 'quiz', 'batch'] as TabId[]).map((t) => {
                const active = tab === t;
                return (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`relative py-3 text-xs font-semibold capitalize transition ${
                      active
                        ? isDark
                          ? 'text-[#38BDF8]'
                          : 'text-[#0284C7]'
                        : `${mutedText} hover:opacity-100`
                    }`}
                  >
                    {t}
                    {active && (
                      <span
                        className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
                        style={{ backgroundColor: isDark ? '#38BDF8' : '#0284C7' }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div ref={panelScrollRef} className="flex-1 overflow-y-auto px-5 py-4">
              {/* TAB 1: PLOTTER */}
              {tab === 'plotter' && (
                <div className="space-y-5">
                  {/* Stage 5–6: Active Classification Hero */}
                  <section className={`border-b pb-4 ${divider}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-mono text-[11px] font-semibold uppercase tracking-widest ${accentText}`}>
                        {result.canClassify && result.field
                          ? `IUGS Field ${result.field.number} · ${mode}`
                          : result.domainStatus === 'ultramafic_excluded'
                          ? 'Domain Exclusion'
                          : 'Validation Required'}
                      </span>
                      {result.canClassify && (
                        <button
                          onClick={() => setTab('inspector')}
                          className={`font-mono text-[11px] font-medium hover:underline ${accentText}`}
                        >
                          Inspect →
                        </button>
                      )}
                    </div>

                    <h2 className="mt-1.5 text-xl font-bold tracking-tight leading-snug">
                      {result.rockName}
                    </h2>

                    {/* Validation Error Banner (e.g. >100% or Q-F conflict) */}
                    {(result.validationStatus === 'invalid_sum' ||
                      result.validationStatus === 'qf_conflict' ||
                      result.validationStatus === 'empty') &&
                      result.validationMessage && (
                        <div className="mt-2.5 rounded-md border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-rose-400">
                          <div className="flex items-start gap-2">
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                            <span>{result.validationMessage}</span>
                          </div>
                          {result.validationStatus === 'invalid_sum' && (
                            <button
                              onClick={() => setModal((prev) => normalizeModalInput(prev, inputMode))}
                              className="mt-2 inline-flex items-center gap-1.5 rounded bg-rose-500/20 px-2.5 py-1 font-mono text-[11px] font-semibold text-rose-300 hover:bg-rose-500/30"
                            >
                              <Scale className="h-3 w-3" /> Normalize to 100%
                            </button>
                          )}
                        </div>
                      )}

                    {/* Ultramafic M' >= 90% Domain Gate Banner */}
                    {result.domainStatus === 'ultramafic_excluded' && result.domainMessage && (
                      <div className="mt-2.5 flex items-start gap-2 rounded-md border border-amber-500/40 bg-amber-500/10 p-2.5 text-xs leading-relaxed text-amber-400">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{result.domainMessage}</span>
                      </div>
                    )}

                    {/* Boundary Proximity Diagnostic */}
                    {result.canClassify && result.boundaryDiagnostic && (
                      <div className="mt-2.5 rounded-md border border-amber-500/35 bg-amber-500/10 p-2.5 text-xs">
                        <div className="font-mono font-semibold text-amber-500">
                          {result.boundaryDiagnostic.summary}
                        </div>
                        <p className={`mt-1 leading-relaxed ${mutedText}`}>
                          {result.boundaryDiagnostic.explanation}
                        </p>
                      </div>
                    )}

                    {/* Incomplete Modal Sum Notice */}
                    {result.validationStatus === 'incomplete' && result.validationMessage && (
                      <p className={`mt-2 text-xs leading-relaxed ${mutedText}`}>
                        {result.validationMessage}
                      </p>
                    )}
                  </section>

                  {/* Stage 3: Calculated Normalized QAPF Coordinates (Explicitly Separated from Raw Inputs) */}
                  <section className={`border-b pb-4 ${divider}`}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className={`text-xs font-semibold ${mutedText}`}>
                        Normalized QAPF coordinates
                      </span>
                      <span className={`font-mono text-[10px] ${mutedText}`}>
                        {coords
                          ? result.domainStatus === 'ultramafic_excluded'
                            ? 'Calculated (plot suppressed)'
                            : `${coords.half} = 100%`
                          : 'Unavailable'}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2 font-mono">
                      <div>
                        <div className={`text-[10px] ${mutedText}`}>
                          {coords?.half === 'APF' ? 'Fₙ' : 'Qₙ'}
                        </div>
                        <div className="mt-0.5 text-sm font-bold tabular-nums">
                          {fmtPct(coords ? (coords.half === 'APF' ? coords.normF : coords.normQ) : null)}
                        </div>
                      </div>
                      <div>
                        <div className={`text-[10px] ${mutedText}`}>Aₙ</div>
                        <div className="mt-0.5 text-sm font-bold tabular-nums">
                          {fmtPct(coords?.normA)}
                        </div>
                      </div>
                      <div>
                        <div className={`text-[10px] ${mutedText}`}>Pₙ</div>
                        <div className="mt-0.5 text-sm font-bold tabular-nums">
                          {fmtPct(coords?.normP)}
                        </div>
                      </div>
                      <div>
                        <div className={`text-[10px] ${mutedText}`}>P/(A+P)</div>
                        <div className={`mt-0.5 text-sm font-bold tabular-nums ${coords?.pRatio !== null && coords ? accentText : ''}`}>
                          {fmtPct(coords?.pRatio)}
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* Stage 1: Editable Composition Inputs + Mode Switch */}
                  <section className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className={`flex rounded-md border p-0.5 text-[11px] ${isDark ? 'border-[#1F2633] bg-[#0B0E14]' : 'border-[#E2E0D8] bg-[#F8F7F4]'}`}>
                        <button
                          onClick={() => handleSwitchInputMode('raw')}
                          className={`rounded px-2 py-0.5 font-medium transition ${
                            inputMode === 'raw'
                              ? isDark
                                ? 'bg-[#1E293B] text-[#F1F5F9]'
                                : 'bg-white text-[#18181B] shadow-sm'
                              : mutedText
                          }`}
                        >
                          Raw Modal
                        </button>
                        <button
                          onClick={() => handleSwitchInputMode('normalized')}
                          className={`rounded px-2 py-0.5 font-medium transition ${
                            inputMode === 'normalized'
                              ? isDark
                                ? 'bg-[#1E293B] text-[#F1F5F9]'
                                : 'bg-white text-[#18181B] shadow-sm'
                              : mutedText
                          }`}
                        >
                          Normalized QAPF
                        </button>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={() => setModal((prev) => normalizeModalInput(prev, inputMode))}
                          className={`font-mono text-[11px] hover:underline ${accentText}`}
                          title="Rescale current composition to 100%"
                        >
                          Normalize
                        </button>
                        <button
                          onClick={() => {
                            setInputMode('raw');
                            setModal(DEFAULT_RAW);
                          }}
                          className={`flex items-center gap-1 font-mono text-[11px] hover:underline ${mutedText}`}
                        >
                          <RotateCcw className="h-3 w-3" /> Reset
                        </button>
                      </div>
                    </div>

                    {/* Live Sum Accounting Pill */}
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className={mutedText}>
                        {inputMode === 'raw' ? "Modal Total (Q+A+P+F+M')" : 'Felsic Total (Q+A+P+F)'}
                      </span>
                      <span
                        className={`font-semibold tabular-nums ${
                          result.validationStatus === 'invalid_sum'
                            ? 'text-rose-400'
                            : result.validationStatus === 'incomplete'
                            ? 'text-amber-400'
                            : 'text-emerald-400'
                        }`}
                      >
                        {(inputMode === 'raw' ? result.totalModalSum : result.felsicSum).toFixed(1)}% / 100%
                      </span>
                    </div>

                    {(
                      [
                        { key: 'Q', label: 'Quartz (Q)' },
                        { key: 'A', label: 'Alkali feldspar (A)' },
                        { key: 'P', label: 'Plagioclase (P)' },
                        { key: 'F', label: 'Feldspathoids (F · excl. Q)' },
                        { key: 'M', label: "Mafic index (M' · ≥90% gate)" },
                      ] as const
                    ).map(({ key, label }) => (
                      <div key={key} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium">{label}</span>
                          <input
                            type="number"
                            min={0}
                            max={100}
                            step={0.5}
                            value={modal[key]}
                            onChange={(e) => updateModal(key, parseFloat(e.target.value))}
                            className={`w-16 rounded border px-2 py-0.5 text-right font-mono text-xs tabular-nums ${
                              isDark
                                ? 'border-[#1F2633] bg-[#0B0E14] text-[#F1F5F9]'
                                : 'border-[#E2E0D8] bg-[#F8F7F4] text-[#18181B]'
                            }`}
                          />
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          step={0.5}
                          value={modal[key]}
                          onChange={(e) => updateModal(key, parseFloat(e.target.value))}
                          style={{ accentColor: isDark ? '#38BDF8' : '#0284C7' }}
                          className="h-1 w-full cursor-pointer rounded-lg"
                        />
                      </div>
                    ))}
                  </section>
                </div>
              )}

              {/* TAB 2: INSPECTOR */}
              {tab === 'inspector' && (
                <Inspector field={activeField} liveResult={result} mode={mode} theme={theme} />
              )}

              {/* TAB 3: QUIZ */}
              {tab === 'quiz' && (
                <QuizPanel mode={mode} theme={theme} onHighlightField={setQuizHighlight} />
              )}

              {/* TAB 4: BATCH */}
              {tab === 'batch' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-[11px] ${mutedText}`}>
                      CSV / TSV (Sample, Q, A, P, F, M)
                    </span>
                    <button
                      onClick={handleRunBatch}
                      className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold text-white transition ${
                        isDark ? 'bg-[#0284C7] hover:bg-[#0369A1]' : 'bg-[#18181B] hover:bg-[#27272A]'
                      }`}
                    >
                      <Upload className="h-3.5 w-3.5" /> Plot Dataset
                    </button>
                  </div>

                  <textarea
                    rows={6}
                    value={csvText}
                    onChange={(e) => setCsvText(e.target.value)}
                    className={`w-full rounded-lg border p-3 font-mono text-xs ${
                      isDark
                        ? 'border-[#1F2633] bg-[#0B0E14] text-[#F1F5F9]'
                        : 'border-[#E2E0D8] bg-[#F8F7F4] text-[#18181B]'
                    }`}
                  />

                  {batchErrors.length > 0 && (
                    <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-400">
                      <div className="font-semibold">Validation errors ({batchErrors.length})</div>
                      <ul className="mt-1 list-disc pl-4">
                        {batchErrors.map((err, i) => (
                          <li key={i}>
                            Row {err.rowNumber}: {err.message}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {batchRows.length > 0 && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono">{batchRows.length} samples processed</span>
                        <button
                          onClick={() => exportBatchToCsv(batchRows)}
                          className={`font-mono hover:underline ${accentText}`}
                        >
                          Export CSV →
                        </button>
                      </div>
                      <div className={`max-h-64 overflow-y-auto rounded-lg border ${divider}`}>
                        <table className="w-full text-left text-xs">
                          <thead className={`border-b font-mono text-[10px] ${divider} ${mutedText}`}>
                            <tr>
                              <th className="px-2.5 py-2">Sample</th>
                              <th className="px-2.5 py-2">Field</th>
                              <th className="px-2.5 py-2">Classification</th>
                            </tr>
                          </thead>
                          <tbody className={`divide-y ${divider}`}>
                            {batchRows.map((r) => (
                              <tr key={r.rowNumber}>
                                <td className="px-2.5 py-2 font-mono font-semibold">{r.sampleId}</td>
                                <td className={`px-2.5 py-2 font-mono ${accentText}`}>
                                  {r.result.field?.number ?? 'UM'}
                                </td>
                                <td className="px-2.5 py-2">{r.result.rockName}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
