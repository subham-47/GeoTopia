import React from 'react';
import { QapfField, RockMode } from './dataset';

interface InspectorProps {
  field: QapfField | null;
  mode: RockMode;
  theme: 'dark' | 'paper';
}

export default function Inspector({ field, mode, theme }: InspectorProps) {
  const isDark = theme === 'dark';

  if (!field) {
    return (
      <div className={`rounded-xl border p-6 text-center text-sm ${isDark ? 'border-[#352D4A] bg-[#211C35]/50 text-[#B5AEC9]' : 'border-[#E4DFF0] bg-[#F6F4EF] text-[#625E73]'}`}>
        Click any field on the QAPF diagram or plot modal values to inspect its IUGS petrography.
      </div>
    );
  }

  const cardCls = isDark
    ? 'rounded-xl border border-[#352D4A] bg-[#211C35]/60 p-3.5'
    : 'rounded-xl border border-[#E4DFF0] bg-[#F6F4EF] p-3.5';

  const labelCls = isDark
    ? 'font-mono text-[10px] uppercase tracking-widest text-[#B5AEC9]'
    : 'font-mono text-[10px] uppercase tracking-widest text-[#625E73]';

  return (
    <div className="space-y-3 text-sm">
      <div className={cardCls}>
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#7146FF]/20 px-2.5 py-0.5 font-mono text-xs font-bold text-[#A17AFF]">
            IUGS Field {field.number}
          </span>
          <span className={labelCls}>{field.category}</span>
        </div>
        <h3 className={`mt-2 text-lg font-bold ${isDark ? 'text-[#FAF8FF]' : 'text-[#19152C]'}`}>
          {mode === 'plutonic' ? field.plutonicName : field.volcanicName}
        </h3>
        <p className={`mt-1 text-xs ${isDark ? 'text-[#B5AEC9]' : 'text-[#625E73]'}`}>
          {mode === 'plutonic' ? 'Volcanic equivalent: ' : 'Plutonic equivalent: '}
          <strong className={isDark ? 'text-[#48E2EF]' : 'text-[#2764F5]'}>
            {mode === 'plutonic' ? field.volcanicName : field.plutonicName}
          </strong>
        </p>
      </div>

      {/* Modal Bounds */}
      <div className="grid grid-cols-3 gap-2">
        <div className={cardCls}>
          <div className={labelCls}>Q Range</div>
          <div className="mt-1 font-mono text-xs font-bold">{field.qRange}</div>
        </div>
        <div className={cardCls}>
          <div className={labelCls}>F Range</div>
          <div className="mt-1 font-mono text-xs font-bold">{field.fRange}</div>
        </div>
        <div className={cardCls}>
          <div className={labelCls}>P/(A+P)</div>
          <div className="mt-1 font-mono text-xs font-bold">{field.pRatioRange}</div>
        </div>
      </div>

      {/* Mineralogy */}
      <div className={cardCls}>
        <div className={labelCls}>Essential Mineralogy</div>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {field.essentialMinerals.map((m) => (
            <span
              key={m}
              className={`rounded-md px-2 py-0.5 text-xs font-medium ${
                isDark ? 'bg-[#48E2EF]/15 text-[#48E2EF]' : 'bg-[#397B75]/15 text-[#397B75]'
              }`}
            >
              {m}
            </span>
          ))}
        </div>
        <div className={`${labelCls} mt-3`}>Accessory Minerals</div>
        <p className={`mt-1 text-xs ${isDark ? 'text-[#B5AEC9]' : 'text-[#625E73]'}`}>
          {field.accessoryMinerals.join(', ')}
        </p>
      </div>

      {/* Diagnostic & Distinctions */}
      <div className={cardCls}>
        <div className={labelCls}>Diagnostic Petrography</div>
        <p className="mt-1 text-xs leading-relaxed">{field.diagnosticFeatures}</p>
        <div className={`${labelCls} mt-3`}>Key Boundary Distinctions</div>
        <p className={`mt-1 text-xs leading-relaxed ${isDark ? 'text-[#B5AEC9]' : 'text-[#625E73]'}`}>
          {field.distinctions}
        </p>
      </div>

      {/* Indian & Global Examples */}
      <div className={cardCls}>
        <div className={labelCls}>Indian Geological Examples</div>
        <ul className="mt-1 list-disc pl-4 text-xs">
          {field.indianExamples.map((ex) => (
            <li key={ex}>{ex}</li>
          ))}
        </ul>
        <div className={`${labelCls} mt-3`}>Global Reference Localities</div>
        <ul className={`mt-1 list-disc pl-4 text-xs ${isDark ? 'text-[#B5AEC9]' : 'text-[#625E73]'}`}>
          {field.globalExamples.map((ex) => (
            <li key={ex}>{ex}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
