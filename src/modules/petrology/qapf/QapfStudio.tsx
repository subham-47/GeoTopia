import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Sun,
  Moon,
  Download,
  RotateCcw,
  AlertTriangle,
  Upload,
  PanelRightClose,
  PanelRightOpen,
  ChevronRight,
} from 'lucide-react';
import { QapfField, RockMode } from './dataset';
import { classifyQapf, ModalInput } from './math';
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

const SAMPLE_CSV = `Sample,Q,A,P,F,M
SG-01,32,38,30,0,8
MD-02,12,25,63,0,18
NS-03,0,58,4,38,14
UM-04,0,2,8,0,92`;

export default function QapfStudio({ onBackToPetrology, onBackToLab }: QapfStudioProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [theme, setTheme] = useState<'dark' | 'paper'>('dark');
  const [mode, setMode] = useState<RockMode>('plutonic');
  const [labelMode, setLabelMode] = useState<LabelLayerMode>('full');
  const [tab, setTab] = useState<TabId>('plotter');
  const [panelOpen, setPanelOpen] = useState(true);
  const [modal, setModal] = useState<ModalInput>({ Q: 30, A: 20, P: 50, F: 0, M: 14 });
  const [selectedField, setSelectedField] = useState<QapfField | null>(null);
  const [quizHighlight, setQuizHighlight] = useState<string | null>(null);
  const [csvText, setCsvText] = useState<string>(SAMPLE_CSV);
  const [batchRows, setBatchRows] = useState<BatchRow[]>([]);
  const [batchErrors, setBatchErrors] = useState<BatchError[]>([]);

  const isDark = theme === 'dark';
  const result = useMemo(() => classifyQapf(modal, mode), [modal, mode]);
  const activeField = selectedField ?? result.field;

  // Keyboard shortcuts for scientific workstation speed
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

  const markerPos = useMemo(() => {
    if (result.status !== 'valid') return null;
    const val = result.half === 'APF' ? -result.normF : result.normQ;
    return { val, pRatio: result.pRatio };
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

  return (
    <div className={`flex h-screen flex-col overflow-hidden transition-colors duration-200 ${shellBg}`}>
      {/* SINGLE UNIFIED 48px WORKSTATION HEADER */}
      <header className={`flex h-12 shrink-0 items-center justify-between gap-3 border-b px-4 ${chromeBg}`}>
        {/* Left: Cohesive GeoTopia Breadcrumb */}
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

        {/* Center: Mode & Label Layer Controls */}
        <div className="flex items-center gap-2">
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

          <div className={`hidden rounded-md border p-0.5 md:flex ${isDark ? 'border-[#1F2633] bg-[#0B0E14]' : 'border-[#E2E0D8] bg-[#F8F7F4]'}`}>
            {(
              [
                { id: 'full', label: 'Labels' },
                { id: 'numbers', label: 'IDs' },
                { id: 'clean', label: 'Clean' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                onClick={() => setLabelMode(opt.id)}
                className={`rounded px-2.5 py-1 font-mono text-[11px] transition ${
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

        {/* Right: Export, Theme & Panel Toggle */}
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
            title="Export High-Res PNG"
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

      {/* FULL-VIEWPORT WORKSPACE (Zero Clipping) */}
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        {/* Left: Primary Scientific Diagram Canvas */}
        <main className="relative min-h-[420px] flex-1 p-2 lg:min-h-0">
          <QapfSvg
            svgRef={svgRef}
            mode={mode}
            theme={theme}
            labelMode={labelMode}
            activeFieldId={tab === 'quiz' ? quizHighlight : activeField?.id ?? null}
            markerPos={markerPos}
            batchRows={batchRows}
            blindMode={tab === 'quiz' && !quizHighlight}
            onPlotPoint={(pt) => {
              setSelectedField(null);
              setModal((prev) => ({ ...prev, ...pt }));
            }}
            onSelectField={(f) => {
              setSelectedField(f);
              setTab('inspector');
              setPanelOpen(true);
            }}
          />
        </main>

        {/* Right: Collapsible Scientific Side Panel */}
        {panelOpen && (
          <aside className={`flex w-full shrink-0 flex-col border-t lg:w-[410px] lg:border-l lg:border-t-0 ${chromeBg}`}>
            {/* Clean Underline Module Tabs */}
            <div className={`grid grid-cols-4 border-b px-2 ${divider}`}>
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

            {/* Scrollable Module Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {/* TAB 1: PLOTTER */}
              {tab === 'plotter' && (
                <div className="space-y-6">
                  {/* Hero Live Classification Readout */}
                  <div className={`border-b pb-4 ${divider}`}>
                    <div className="flex items-center justify-between">
                      <span className={`font-mono text-[11px] font-semibold uppercase tracking-widest ${accentText}`}>
                        {result.status === 'valid'
                          ? `Field ${result.field?.number} · ${mode}`
                          : 'Domain Gate'}
                      </span>
                      {result.status === 'valid' && (
                        <button
                          onClick={() => setTab('inspector')}
                          className={`font-mono text-[11px] font-medium hover:underline ${accentText}`}
                        >
                          Open Inspector →
                        </button>
                      )}
                    </div>
                    <h2 className="mt-1.5 text-2xl font-bold tracking-tight">{result.rockName}</h2>
                    {result.nearBoundary && (
                      <p className="mt-1 font-mono text-[11px] text-amber-400">
                        {result.nearBoundary}
                      </p>
                    )}
                    {result.reason && (
                      <p className="mt-2 flex items-start gap-2 text-xs leading-relaxed text-amber-400">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{result.reason}</span>
                      </p>
                    )}
                  </div>

                  {/* Normalized Summary Strip */}
                  <div className={`grid grid-cols-4 gap-2 border-b pb-4 font-mono ${divider}`}>
                    <div>
                      <div className={`text-[10px] uppercase ${mutedText}`}>
                        {result.half === 'APF' ? 'F' : 'Q'}
                      </div>
                      <div className="mt-0.5 text-base font-bold tabular-nums">
                        {(result.half === 'APF' ? result.normF : result.normQ).toFixed(1)}%
                      </div>
                    </div>
                    <div>
                      <div className={`text-[10px] uppercase ${mutedText}`}>A</div>
                      <div className="mt-0.5 text-base font-bold tabular-nums">
                        {result.normA.toFixed(1)}%
                      </div>
                    </div>
                    <div>
                      <div className={`text-[10px] uppercase ${mutedText}`}>P</div>
                      <div className="mt-0.5 text-base font-bold tabular-nums">
                        {result.normP.toFixed(1)}%
                      </div>
                    </div>
                    <div>
                      <div className={`text-[10px] uppercase ${mutedText}`}>P/(A+P)</div>
                      <div className={`mt-0.5 text-base font-bold tabular-nums ${accentText}`}>
                        {result.pRatio.toFixed(1)}%
                      </div>
                    </div>
                  </div>

                  {/* Precision Modal Controls */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-semibold uppercase tracking-wider ${mutedText}`}>
                        Raw Modal Composition (%)
                      </span>
                      <button
                        onClick={() => setModal({ Q: 30, A: 20, P: 50, F: 0, M: 14 })}
                        className={`flex items-center gap-1 font-mono text-[11px] hover:underline ${accentText}`}
                      >
                        <RotateCcw className="h-3 w-3" /> Reset
                      </button>
                    </div>

                    {(
                      [
                        { key: 'Q', label: 'Quartz (Q)' },
                        { key: 'A', label: 'Alkali Feldspar (A)' },
                        { key: 'P', label: 'Plagioclase (P)' },
                        { key: 'F', label: 'Feldspathoids (F · excl. Q)' },
                        { key: 'M', label: "Mafic Index (M' · ≥90% gate)" },
                      ] as const
                    ).map(({ key, label }) => (
                      <div key={key} className="space-y-1.5">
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
                  </div>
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
                    <span className={`font-mono text-[11px] uppercase tracking-wider ${mutedText}`}>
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
                      <div className="font-semibold">Validation Errors ({batchErrors.length})</div>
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
                        <span className="font-mono">{batchRows.length} samples classified</span>
                        <button
                          onClick={() => exportBatchToCsv(batchRows)}
                          className={`font-mono hover:underline ${accentText}`}
                        >
                          Export CSV →
                        </button>
                      </div>
                      <div className={`max-h-64 overflow-y-auto rounded-lg border ${divider}`}>
                        <table className="w-full text-left text-xs">
                          <thead className={`border-b font-mono text-[10px] uppercase ${divider} ${mutedText}`}>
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
