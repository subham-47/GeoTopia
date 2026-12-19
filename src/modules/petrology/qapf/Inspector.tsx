import React from 'react';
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

  const divider = isDark ? 'border-[#1F2633]' : 'border-[#E2E0D8]';
  const mutedText = isDark ? 'text-[#94A3B8]' : 'text-[#52525B]';
  const accentText = isDark ? 'text-[#38BDF8]' : 'text-[#0284C7]';
  const isLiveMatch = liveResult.canClassify && liveResult.field?.id === field.id;
  const coords = liveResult.coordinates;

  return (
    <article className="space-y-5">
      <header className={`border-b pb-4 ${divider}`}>
        <div className="flex items-center justify-between gap-2">
          <span className={`font-mono text-[11px] font-semibold uppercase tracking-widest ${accentText}`}>
            IUGS Field {field.number}
          </span>
          <span className={`text-xs ${mutedText}`}>{field.category}</span>
        </div>

        <h2 className="mt-1.5 text-2xl font-bold tracking-tight leading-snug">
          {mode === 'plutonic' ? field.plutonicName : field.volcanicName}
        </h2>

        <p className={`mt-1 text-sm ${mutedText}`}>
          {mode === 'plutonic' ? 'Volcanic equivalent: ' : 'Plutonic equivalent: '}
          <span className={isDark ? 'font-medium text-[#E2E8F0]' : 'font-medium text-[#18181B]'}>
            {mode === 'plutonic' ? field.volcanicName : field.plutonicName}
          </span>
        </p>

        {isLiveMatch && liveResult.boundaryDiagnostic && (
          <div className="mt-3 rounded-md border border-amber-500/35 bg-amber-500/10 p-2.5 text-xs">
            <div className="font-mono font-semibold text-amber-500">
              Boundary sensitivity · {liveResult.boundaryDiagnostic.summary}
            </div>
            <p className={`mt-1 leading-relaxed ${mutedText}`}>
              {liveResult.boundaryDiagnostic.explanation}
            </p>
          </div>
        )}
      </header>

      {/* Field Bounds vs Plotted Coordinates */}
      <section className={`grid grid-cols-3 gap-4 border-b pb-4 ${divider}`}>
        <div>
          <div className={`font-mono text-[11px] ${mutedText}`}>Q</div>
          <div className="mt-0.5 font-mono text-sm font-bold tabular-nums">{field.qRange}</div>
          {isLiveMatch && coords && (
            <div className={`mt-0.5 font-mono text-[11px] ${accentText}`}>Plot: {coords.normQ.toFixed(1)}%</div>
          )}
        </div>
        <div>
          <div className={`font-mono text-[11px] ${mutedText}`}>F</div>
          <div className="mt-0.5 font-mono text-sm font-bold tabular-nums">{field.fRange}</div>
          {isLiveMatch && coords && (
            <div className={`mt-0.5 font-mono text-[11px] ${accentText}`}>Plot: {coords.normF.toFixed(1)}%</div>
          )}
        </div>
        <div>
          <div className={`font-mono text-[11px] ${mutedText}`}>P/(A+P)</div>
          <div className="mt-0.5 font-mono text-sm font-bold tabular-nums">{field.pRatioRange}</div>
          {isLiveMatch && coords && (
            <div className={`mt-0.5 font-mono text-[11px] ${accentText}`}>
              Plot: {coords.pRatio !== null ? `${coords.pRatio.toFixed(1)}%` : '—'}
            </div>
          )}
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
