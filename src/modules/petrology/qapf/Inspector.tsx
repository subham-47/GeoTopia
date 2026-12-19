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
        Select any field on the QAPF diagram or plot modal percentages to inspect its IUGS petrography.
      </div>
    );
  }

  const divider = isDark ? 'border-[#1F2633]' : 'border-[#E2E0D8]';
  const mutedText = isDark ? 'text-[#94A3B8]' : 'text-[#52525B]';
  const accentText = isDark ? 'text-[#38BDF8]' : 'text-[#0284C7]';
  const isLiveMatch = liveResult.status === 'valid' && liveResult.field?.id === field.id;

  return (
    <article className="space-y-5">
      {/* Primary Classification Hero */}
      <header className={`border-b pb-4 ${divider}`}>
        <div className="flex items-center justify-between gap-2">
          <span className={`font-mono text-[11px] font-semibold uppercase tracking-widest ${accentText}`}>
            IUGS Classification · Field {field.number}
          </span>
          <span className={`text-xs ${mutedText}`}>{field.category}</span>
        </div>

        <h2 className="mt-2 text-2xl font-bold tracking-tight">
          {mode === 'plutonic' ? field.plutonicName : field.volcanicName}
        </h2>

        <p className={`mt-1 text-sm ${mutedText}`}>
          {mode === 'plutonic' ? 'Volcanic equivalent: ' : 'Plutonic equivalent: '}
          <span className={isDark ? 'font-medium text-[#E2E8F0]' : 'font-medium text-[#18181B]'}>
            {mode === 'plutonic' ? field.volcanicName : field.plutonicName}
          </span>
        </p>

        {isLiveMatch && liveResult.nearBoundary && (
          <p className="mt-2 font-mono text-[11px] text-amber-400">
            Note: Plotted sample is {liveResult.nearBoundary.toLowerCase()}.
          </p>
        )}
      </header>

      {/* Key Numerical Bounds (Clean Typographic Strip, No Boxes) */}
      <section className={`grid grid-cols-3 gap-4 border-b pb-4 ${divider}`}>
        <div>
          <div className={`font-mono text-[11px] uppercase ${mutedText}`}>Q</div>
          <div className="mt-0.5 font-mono text-base font-bold tabular-nums">{field.qRange}</div>
          {isLiveMatch && (
            <div className={`font-mono text-[11px] ${accentText}`}>Plot: {liveResult.normQ.toFixed(1)}%</div>
          )}
        </div>
        <div>
          <div className={`font-mono text-[11px] uppercase ${mutedText}`}>F</div>
          <div className="mt-0.5 font-mono text-base font-bold tabular-nums">{field.fRange}</div>
          {isLiveMatch && (
            <div className={`font-mono text-[11px] ${accentText}`}>Plot: {liveResult.normF.toFixed(1)}%</div>
          )}
        </div>
        <div>
          <div className={`font-mono text-[11px] uppercase ${mutedText}`}>P/(A+P)</div>
          <div className="mt-0.5 font-mono text-base font-bold tabular-nums">{field.pRatioRange}</div>
          {isLiveMatch && (
            <div className={`font-mono text-[11px] ${accentText}`}>Plot: {liveResult.pRatio.toFixed(1)}%</div>
          )}
        </div>
      </section>

      {/* Mineralogy */}
      <section className={`space-y-2 border-b pb-4 ${divider}`}>
        <h3 className="text-xs font-semibold uppercase tracking-wider opacity-75">Essential Mineralogy</h3>
        <p className="text-sm leading-relaxed">
          {field.essentialMinerals.join(' · ')}
        </p>
        <p className={`text-xs leading-relaxed ${mutedText}`}>
          <span className="font-semibold">Accessory phases:</span> {field.accessoryMinerals.join(', ')}
        </p>
      </section>

      {/* Diagnostic Petrography & Distinctions */}
      <section className={`space-y-3 border-b pb-4 ${divider}`}>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider opacity-75">Diagnostic Petrography</h3>
          <p className="mt-1.5 text-sm leading-relaxed">{field.diagnosticFeatures}</p>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider opacity-75">Boundary Distinctions</h3>
          <p className={`mt-1 text-sm leading-relaxed ${mutedText}`}>{field.distinctions}</p>
        </div>
      </section>

      {/* Reference Localities */}
      <section className="space-y-2.5 pb-2">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider opacity-75">Indian Occurrences</h3>
          <p className="mt-1 text-sm leading-relaxed">{field.indianExamples.join(' · ')}</p>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider opacity-75">Global Localities</h3>
          <p className={`mt-1 text-sm leading-relaxed ${mutedText}`}>{field.globalExamples.join(' · ')}</p>
        </div>
        <p className={`pt-2 font-mono text-[11px] ${mutedText}`}>
          Ref: {field.reference}
        </p>
      </section>
    </article>
  );
}
