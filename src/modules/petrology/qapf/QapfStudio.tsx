import React, { useMemo, useRef, useState } from 'react';
import { Sun, Moon, Download, RotateCcw, AlertTriangle, Upload } from 'lucide-react';
import { QapfField, RockMode } from './dataset';
import { classifyQapf, ModalInput } from './math';
import { parseBatchCsv, exportBatchToCsv, BatchRow, BatchError } from './batch';
import { exportPngFromSvg, exportSvgElement } from './export';
import QapfSvg from './QapfSvg';
import Inspector from './Inspector';
import QuizPanel from './QuizPanel';

type TabId = 'plotter' | 'inspector' | 'quiz' | 'batch';

const SAMPLE_CSV = `Sample,Q,A,P,F,M
SG-01,32,38,30,0,8
MD-02,12,25,63,0,18
NS-03,0,58,4,38,14
UM-04,0,2,8,0,92`;

export default function QapfStudio() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [theme, setTheme] = useState<'dark' | 'paper'>('dark');
  const [mode, setMode] = useState<RockMode>('plutonic');
  const [tab, setTab] = useState<TabId>('plotter');
  const [modal, setModal] = useState<ModalInput>({ Q: 30, A: 35, P: 35, F: 0, M: 12 });
  const [selectedField, setSelectedField] = useState<QapfField | null>(null);
  const [quizHighlight, setQuizHighlight] = useState<string | null>(null);
  const [csvText, setCsvText] = useState<string>(SAMPLE_CSV);
  const [batchRows, setBatchRows] = useState<BatchRow[]>([]);
  const [batchErrors, setBatchErrors] = useState<BatchError[]>([]);

  const isDark = theme === 'dark';
  const result = useMemo(() => classifyQapf(modal, mode), [modal, mode]);
  const activeField = selectedField ?? result.field;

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

  const shellBg = isDark ? 'bg-[#090812] text-[#FAF8FF]' : 'bg-[#F6F4EF] text-[#19152C]';
  const cardBg = isDark
    ? 'border-[#352D4A] bg-[#151322]'
    : 'border-[#E4DFF0] bg-white shadow-sm';

  return (
    <div
      className={`min-h-[calc(100vh-49px)] transition-colors duration-200 ${shellBg}`}
      style={
        isDark
          ? {
              backgroundImage:
                'radial-gradient(ellipse at 75% 20%, rgba(113,70,255,0.18), transparent 45%), radial-gradient(ellipse at 18% 82%, rgba(39,100,245,0.14), transparent 45%)',
            }
          : undefined
      }
    >
      <div className="mx-auto max-w-[1440px] px-4 py-4 md:px-6">
        {/* Studio Toolbar */}
        <div className={`mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 ${cardBg}`}>
          <div>
            <h1 className="text-base font-bold tracking-tight md:text-lg">
              GeoTopia <span className="text-[#48E2EF]">|</span> QAPF Petrology Studio
            </h1>
            <p className={`font-mono text-[11px] ${isDark ? 'text-[#B5AEC9]' : 'text-[#625E73]'}`}>
              IUGS Igneous Rock Classification (Streckeisen 1976 · Le Maitre 2002)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Plutonic / Volcanic Segmented Control */}
            <div className={`flex rounded-full border p-0.5 ${isDark ? 'border-[#352D4A] bg-[#090812]' : 'border-[#E4DFF0] bg-[#F6F4EF]'}`}>
              {(['plutonic', 'volcanic'] as RockMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold capitalize transition ${
                    mode === m
                      ? 'bg-gradient-to-r from-[#7146FF] to-[#2764F5] text-white shadow'
                      : isDark
                      ? 'text-[#B5AEC9] hover:text-white'
                      : 'text-[#625E73] hover:text-[#19152C]'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            {/* Export Buttons */}
            <button
              onClick={() => exportSvgElement(svgRef.current)}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                isDark
                  ? 'border-[#352D4A] bg-[#211C35] text-[#FAF8FF] hover:border-[#48E2EF]'
                  : 'border-[#E4DFF0] bg-[#F6F4EF] text-[#19152C] hover:border-[#7146FF]'
              }`}
              title="Export Publication SVG"
            >
              <Download className="h-3.5 w-3.5" /> SVG
            </button>
            <button
              onClick={() => exportPngFromSvg(svgRef.current, isDark ? '#090812' : '#FFFFFF', 3)}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                isDark
                  ? 'border-[#352D4A] bg-[#211C35] text-[#FAF8FF] hover:border-[#48E2EF]'
                  : 'border-[#E4DFF0] bg-[#F6F4EF] text-[#19152C] hover:border-[#7146FF]'
              }`}
              title="Export 3x High-Res PNG"
            >
              <Download className="h-3.5 w-3.5" /> PNG
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(isDark ? 'paper' : 'dark')}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                isDark
                  ? 'border-[#352D4A] bg-[#211C35] text-[#E6C675] hover:border-[#E6C675]'
                  : 'border-[#E4DFF0] bg-[#F6F4EF] text-[#19152C] hover:border-[#7146FF]'
              }`}
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              {isDark ? 'Paper' : 'Dark'}
            </button>
          </div>
        </div>

        {/* Main 2-Column Workspace */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left: Interactive QAPF Diagram */}
          <div className={`rounded-2xl border p-3 lg:col-span-7 xl:col-span-8 ${cardBg}`}>
            <QapfSvg
              svgRef={svgRef}
              mode={mode}
              theme={theme}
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
              }}
            />
            <p className={`mt-1 text-center font-mono text-[11px] ${isDark ? 'text-[#B5AEC9]' : 'text-[#625E73]'}`}>
              Click or drag anywhere inside the diamond to plot modal composition · Click any field to inspect IUGS petrography
            </p>
          </div>

          {/* Right: Control & Knowledge Panel */}
          <div className={`flex flex-col rounded-2xl border p-4 lg:col-span-5 xl:col-span-4 ${cardBg}`}>
            {/* Tabs */}
            <div className={`mb-4 grid grid-cols-4 gap-1 rounded-xl border p-1 ${isDark ? 'border-[#352D4A] bg-[#090812]' : 'border-[#E4DFF0] bg-[#F6F4EF]'}`}>
              {(['plotter', 'inspector', 'quiz', 'batch'] as TabId[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`rounded-lg py-1.5 text-xs font-semibold capitalize transition ${
                    tab === t
                      ? isDark
                        ? 'bg-[#211C35] text-[#48E2EF] shadow'
                        : 'bg-white text-[#7146FF] shadow-sm'
                      : isDark
                      ? 'text-[#B5AEC9] hover:text-white'
                      : 'text-[#625E73] hover:text-[#19152C]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* TAB 1: PLOTTER */}
            {tab === 'plotter' && (
              <div className="space-y-4">
                {/* Live Classification Banner */}
                <div
                  className={`rounded-xl border p-3.5 ${
                    result.status === 'ultramafic_gate'
                      ? 'border-amber-400/50 bg-amber-500/15'
                      : result.status === 'invalid'
                      ? 'border-rose-400/50 bg-rose-500/15'
                      : isDark
                      ? 'border-[#48E2EF]/40 bg-[#211C35]'
                      : 'border-[#7146FF]/30 bg-[#F0ECFF]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-widest opacity-80">
                      {result.status === 'valid'
                        ? `Field ${result.field?.number} · ${mode}`
                        : 'Classification Gate'}
                    </span>
                    {result.status === 'valid' && (
                      <button
                        onClick={() => setTab('inspector')}
                        className="font-mono text-[11px] font-semibold text-[#48E2EF] hover:underline"
                      >
                        Inspect →
                      </button>
                    )}
                  </div>
                  <div className="mt-1 text-lg font-bold">{result.rockName}</div>
                  {result.reason && (
                    <p className="mt-1.5 flex items-start gap-1.5 text-xs leading-relaxed text-amber-300">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{result.reason}</span>
                    </p>
                  )}
                </div>

                {/* Precision Sliders + Numeric Inputs */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-wider opacity-75">
                      Raw Modal Inputs (%)
                    </span>
                    <button
                      onClick={() => setModal({ Q: 30, A: 35, P: 35, F: 0, M: 12 })}
                      className="flex items-center gap-1 font-mono text-[11px] text-[#48E2EF] hover:underline"
                    >
                      <RotateCcw className="h-3 w-3" /> Reset
                    </button>
                  </div>

                  {(
                    [
                      { key: 'Q', label: 'Q — Quartz', accent: '#FACC15' },
                      { key: 'A', label: 'A — Alkali Feldspar', accent: '#FB7185' },
                      { key: 'P', label: 'P — Plagioclase', accent: '#48E2EF' },
                      { key: 'F', label: 'F — Feldspathoids (excl. Q)', accent: '#A17AFF' },
                      { key: 'M', label: "M' — Mafic Color Index", accent: '#E56CDB' },
                    ] as const
                  ).map(({ key, label, accent }) => (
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
                          className={`w-16 rounded-md border px-2 py-0.5 text-right font-mono text-xs ${
                            isDark
                              ? 'border-[#352D4A] bg-[#090812] text-[#FAF8FF]'
                              : 'border-[#E4DFF0] bg-[#F6F4EF] text-[#19152C]'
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
                        style={{ accentColor: accent }}
                        className="h-1.5 w-full cursor-pointer rounded-lg"
                      />
                    </div>
                  ))}
                </div>

                {/* Normalized Readout */}
                <div className={`rounded-xl border p-3 ${isDark ? 'border-[#352D4A] bg-[#090812]/70' : 'border-[#E4DFF0] bg-[#F6F4EF]'}`}>
                  <div className="font-mono text-[10px] uppercase tracking-widest opacity-70">
                    Normalized to 100% ({result.half})
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-2 text-center font-mono">
                    <div>
                      <div className="text-[10px] opacity-70">{result.half === 'APF' ? 'F%' : 'Q%'}</div>
                      <div className="text-sm font-bold">
                        {(result.half === 'APF' ? result.normF : result.normQ).toFixed(1)}%
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] opacity-70">A%</div>
                      <div className="text-sm font-bold">{result.normA.toFixed(1)}%</div>
                    </div>
                    <div>
                      <div className="text-[10px] opacity-70">P%</div>
                      <div className="text-sm font-bold">{result.normP.toFixed(1)}%</div>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2 font-mono text-xs">
                    <span className="opacity-75">Plagioclase Ratio P/(A+P)</span>
                    <span className="font-bold text-[#48E2EF]">{result.pRatio.toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: INSPECTOR */}
            {tab === 'inspector' && (
              <Inspector field={activeField} mode={mode} theme={theme} />
            )}

            {/* TAB 3: QUIZ */}
            {tab === 'quiz' && (
              <QuizPanel mode={mode} theme={theme} onHighlightField={setQuizHighlight} />
            )}

            {/* TAB 4: BATCH */}
            {tab === 'batch' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider opacity-75">
                    CSV / TSV Input (Sample, Q, A, P, F, M)
                  </span>
                  <button
                    onClick={handleRunBatch}
                    className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7146FF] to-[#2764F5] px-3.5 py-1 text-xs font-semibold text-white"
                  >
                    <Upload className="h-3 w-3" /> Plot Batch
                  </button>
                </div>

                <textarea
                  rows={5}
                  value={csvText}
                  onChange={(e) => setCsvText(e.target.value)}
                  className={`w-full rounded-xl border p-2.5 font-mono text-xs ${
                    isDark
                      ? 'border-[#352D4A] bg-[#090812] text-[#FAF8FF]'
                      : 'border-[#E4DFF0] bg-[#F6F4EF] text-[#19152C]'
                  }`}
                />

                {batchErrors.length > 0 && (
                  <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-2.5 text-xs text-rose-300">
                    <div className="font-semibold">Validation Errors ({batchErrors.length}):</div>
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
                        className="font-mono text-[#48E2EF] hover:underline"
                      >
                        Export CSV →
                      </button>
                    </div>
                    <div className="max-h-56 overflow-y-auto rounded-xl border border-[#352D4A]">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-[#211C35] font-mono text-[10px] uppercase">
                          <tr>
                            <th className="px-2.5 py-2">Sample</th>
                            <th className="px-2.5 py-2">Field</th>
                            <th className="px-2.5 py-2">Rock</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#352D4A]/60">
                          {batchRows.map((r) => (
                            <tr key={r.rowNumber}>
                              <td className="px-2.5 py-1.5 font-mono font-semibold">{r.sampleId}</td>
                              <td className="px-2.5 py-1.5 font-mono text-[#48E2EF]">
                                {r.result.field?.number ?? 'UM'}
                              </td>
                              <td className="px-2.5 py-1.5">{r.result.rockName}</td>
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
        </div>
      </div>
    </div>
  );
}
