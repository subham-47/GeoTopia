import React from 'react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { QapfField, RockMode } from './dataset';
import { ClassificationResult } from './math';

interface InspectorProps {
  field: QapfField | null;
  liveResult: ClassificationResult;
  mode: RockMode;
  theme: 'dark' | 'paper';
}

export default function Inspector({ field, liveResult, mode, theme }: InspectorProps) {
  const isDark = theme === 'dark';

  if (!field) {
    return (
      <div className="py-10 text-center text-sm opacity-65">
        Select any field on the QAPF diagram or enter a valid modal composition to inspect its IUGS petrography.
      </div>
    );
  }

  const divider = isDark ? 'border-[#1E3F60]' : 'border-[#E2E8F0]';
  const mutedText = isDark ? 'text-[#94A3B8]' : 'text-[#475569]';
  const blueText = isDark ? 'text-[#60A5FA]' : 'text-[#134686]';
  const goldText = isDark ? 'text-[#E6C675]' : 'text-[#B58114]';
  const isLiveMatch = liveResult.canClassify && liveResult.field?.id === field.id;
  const coords = liveResult.coordinates;
  const rockTitle = mode === 'plutonic' ? field.plutonicName : field.volcanicName;

  return (
    <article className="space-y-4">
      {/* FIXED-HEIGHT HERO HEADER — Zero layout shift when rock name or boundary warning changes */}
      <header className={`border-b pb-4 ${divider}`}>
        <div className="flex items-center justify-between gap-2">
          <span className={`font-mono text-[11px] font-semibold uppercase tracking-widest ${goldText}`}>
            IUGS Field {field.number}
          </span>
          <span className={`truncate text-xs ${mutedText}`}>{field.category}</span>
        </div>

        {/* Locked 2-line title container so 1-line and 2-line rock names never shift content below */}
        <div className="mt-1.5 flex h-[3.25rem] items-center">
          <h2
            title={rockTitle}
            className="line-clamp-2 text-xl font-bold leading-snug tracking-tight"
          >
            {rockTitle}
          </h2>
        </div>

        <p className={`mt-0.5 truncate text-xs ${mutedText}`}>
          {mode === 'plutonic' ? 'Volcanic equivalent: ' : 'Plutonic equivalent: '}
          <span className={isDark ? 'font-medium text-[#E2E8F0]' : 'font-medium text-[#0B2545]'}>
            {mode === 'plutonic' ? field.volcanicName : field.plutonicName}
          </span>
        </p>

        {/* Locked 56px diagnostic slot — prevents shaky vertical jumps */}
        <div className="mt-3 h-[56px]">
          {isLiveMatch && liveResult.boundaryDiagnostic ? (
            <div
              className={`flex h-full items-center gap-2 rounded-md border px-2.5 text-xs ${
                isDark
                  ? 'border-[#E6C675]/40 bg-[#E6C675]/10 text-[#E6C675]'
                  : 'border-[#D4A537]/50 bg-[#FDF8EB] text-[#8C6209]'
              }`}
            >
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <div className="min-w-0 leading-tight">
                <div className="truncate font-mono text-[11px] font-semibold">
                  {liveResult.boundaryDiagnostic.summary}
                </div>
                <div className="truncate text-[11px] opacity-85">
                  {liveResult.boundaryDiagnostic.explanation}
                </div>
              </div>
            </div>
          ) : (
            <div
              className={`flex h-full items-center gap-2 rounded-md border px-2.5 text-xs ${
                isDark
                  ? 'border-[#1E3F60] bg-[#071A2B]/60 text-[#94A3B8]'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]'
              }`}
            >
              <CheckCircle2 className={`h-4 w-4 shrink-0 ${blueText}`} />
              <div className="min-w-0 leading-tight">
                <div className="truncate font-mono text-[11px] font-semibold">
                  {isLiveMatch ? 'Active Plotted Field' : 'Reference Inspection'}
                </div>
                <div className="truncate text-[11px] opacity-80">
                  {isLiveMatch
                    ? 'Interior to IUGS boundary limits (Streckeisen 1976).'
                    : 'Click on the diagram or adjust sliders to plot here.'}
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Field Bounds vs Plotted Coordinates (Bolted in place) */}
      <section className={`grid grid-cols-3 gap-4 border-b pb-4 ${divider}`}>
        <div>
          <div className={`font-mono text-[11px] ${mutedText}`}>Q</div>
          <div className="mt-0.5 font-mono text-sm font-bold tabular-nums">{field.qRange}</div>
          <div className={`mt-0.5 h-4 font-mono text-[11px] ${blueText}`}>
            {isLiveMatch && coords ? `Plot: ${coords.normQ.toFixed(1)}%` : ''}
          </div>
        </div>
        <div>
          <div className={`font-mono text-[11px] ${mutedText}`}>F</div>
          <div className="mt-0.5 font-mono text-sm font-bold tabular-nums">{field.fRange}</div>
          <div className={`mt-0.5 h-4 font-mono text-[11px] ${blueText}`}>
            {isLiveMatch && coords ? `Plot: ${coords.normF.toFixed(1)}%` : ''}
          </div>
        </div>
        <div>
          <div className={`font-mono text-[11px] ${mutedText}`}>P/(A+P)</div>
          <div className="mt-0.5 font-mono text-sm font-bold tabular-nums">{field.pRatioRange}</div>
          <div className={`mt-0.5 h-4 font-mono text-[11px] ${goldText}`}>
            {isLiveMatch && coords
              ? `Plot: ${coords.pRatio !== null ? `${coords.pRatio.toFixed(1)}%` : '—'}`
              : ''}
          </div>
        </div>
      </section>

      <section className={`space-y-2 border-b pb-4 ${divider}`}>
        <h3 className={`text-xs font-semibold tracking-wide ${mutedText}`}>Essential mineralogy</h3>
        <p className="text-sm leading-relaxed">{field.essentialMinerals.join(' · ')}</p>
        <p className={`text-xs leading-relaxed ${mutedText}`}>
          <span className="font-semibold">Accessory phases:</span> {field.accessoryMinerals.join(', ')}
        </p>
      </section>

      <section className={`space-y-3 border-b pb-4 ${divider}`}>
        <div>
          <h3 className={`text-xs font-semibold tracking-wide ${mutedText}`}>Diagnostic petrography</h3>
          <p className="mt-1 text-sm leading-relaxed">{field.diagnosticFeatures}</p>
        </div>
        <div>
          <h3 className={`text-xs font-semibold tracking-wide ${mutedText}`}>Boundary distinctions</h3>
          <p className={`mt-1 text-sm leading-relaxed ${mutedText}`}>{field.distinctions}</p>
        </div>
      </section>

      <section className="space-y-2.5 pb-2">
        <div>
          <h3 className={`text-xs font-semibold tracking-wide ${mutedText}`}>Indian occurrences</h3>
          <p className="mt-1 text-sm leading-relaxed">{field.indianExamples.join(' · ')}</p>
        </div>
        <div>
          <h3 className={`text-xs font-semibold tracking-wide ${mutedText}`}>Global reference localities</h3>
          <p className={`mt-1 text-sm leading-relaxed ${mutedText}`}>{field.globalExamples.join(' · ')}</p>
        </div>
        <p className={`pt-2 font-mono text-[11px] ${mutedText}`}>Reference: {field.reference}</p>
      </section>
    </article>
  );
}
