import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import QapfStudio from '../modules/petrology/qapf/QapfStudio';

interface PetrologyModule {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  status: 'live' | 'coming-soon';
  tag: string;
}

const PETROLOGY_MODULES: PetrologyModule[] = [
  {
    id: 'qapf',
    title: 'QAPF Classification',
    subtitle: 'Streckeisen (1976) · Le Maitre (2002)',
    description:
      'Interactive plutonic & volcanic modal classification with M\' ≥ 90% ultramafic gate, Indian examples, strict CSV batch plotter, and publication exports.',
    status: 'live',
    tag: 'Modal · IUGS',
  },
  {
    id: 'tas',
    title: 'TAS Diagram',
    subtitle: 'Total Alkali–Silica (Le Bas et al. 1986)',
    description:
      'Whole-rock geochemical classification for volcanic rocks with Irvine–Baragar alkaline/subalkaline boundary.',
    status: 'coming-soon',
    tag: 'Geochemistry · IUGS',
  },
  {
    id: 'ultramafic',
    title: 'Ultramafic Ternaries',
    subtitle: 'Ol–Opx–Cpx & Ol–Px–Hbl (M\' ≥ 90%)',
    description:
      'Dedicated IUGS classification for peridotites, pyroxenites, and hornblendites.',
    status: 'coming-soon',
    tag: 'Modal · Ultramafic',
  },
  {
    id: 'afm',
    title: 'AFM & Shand ASI',
    subtitle: 'Tholeiitic vs Calc-Alkaline · Alumina Saturation',
    description:
      'Magma series discrimination and peraluminous/metaluminous/peralkaline granitoid plotting.',
    status: 'coming-soon',
    tag: 'Geochemistry',
  },
];

export default function PetrologyLab() {
  const { toolId } = useParams<{ toolId?: string }>();
  const navigate = useNavigate();

  if (toolId === 'qapf') {
    return (
      <div className="min-h-screen bg-[#090812] text-[#FAF8FF]">
        <header className="flex items-center justify-between border-b border-[#352D4A] bg-[#151322] px-4 py-2.5">
          <button
            onClick={() => navigate('/lab/petrology')}
            className="rounded-full border border-[#48E2EF]/40 bg-[#48E2EF]/10 px-3.5 py-1 text-xs font-semibold text-[#48E2EF] transition hover:bg-[#48E2EF]/20"
          >
            ← Petrology Lab
          </button>
          <span className="font-mono text-xs font-semibold tracking-wider text-[#FAF8FF]">
            QAPF Classification Studio
          </span>
          <button
            onClick={() => navigate('/lab')}
            className="text-xs text-[#B5AEC9] transition hover:text-white"
          >
            Lab Hub
          </button>
        </header>
        <QapfStudio />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-[#090812] px-6 py-12 text-[#FAF8FF]"
      style={{
        backgroundImage:
          'radial-gradient(ellipse at 75% 20%, rgba(113,70,255,0.20), transparent 45%), radial-gradient(ellipse at 20% 80%, rgba(39,100,245,0.16), transparent 45%)',
      }}
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#48E2EF]">
              GeoTopia Interactive Studio
            </p>
            <h1 className="mt-1 text-3xl font-bold">Petrology Lab</h1>
            <p className="mt-2 text-sm text-[#B5AEC9]">
              IUGS igneous &amp; geochemical classification instruments.
            </p>
          </div>
          <button
            onClick={() => navigate('/lab')}
            className="rounded-full border border-[#352D4A] bg-[#151322] px-4 py-2 text-xs font-semibold text-[#FAF8FF] transition hover:border-[#48E2EF]"
          >
            ← Back to Lab Hub
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {PETROLOGY_MODULES.map((mod) => {
            const isLive = mod.status === 'live';
            return (
              <button
                key={mod.id}
                disabled={!isLive}
                onClick={() => isLive && navigate(`/lab/petrology/${mod.id}`)}
                className={`flex flex-col items-start rounded-2xl border p-6 text-left transition ${
                  isLive
                    ? 'cursor-pointer border-[#48E2EF]/35 bg-[#151322] hover:-translate-y-0.5 hover:border-[#48E2EF] hover:bg-[#211C35]'
                    : 'cursor-not-allowed border-[#352D4A]/60 bg-[#151322]/60 opacity-60'
                }`}
              >
                <div className="mb-3 flex w-full items-center justify-between">
                  <span className="rounded-full bg-[#7146FF]/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#A17AFF]">
                    {mod.tag}
                  </span>
                  <span className={`font-mono text-[11px] ${isLive ? 'text-[#48E2EF]' : 'text-[#B5AEC9]'}`}>
                    {isLive ? 'Live →' : 'Coming Soon'}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-[#FAF8FF]">{mod.title}</h2>
                <p className="mt-1 font-mono text-xs text-[#B5AEC9]">{mod.subtitle}</p>
                <p className="mt-3 text-xs leading-relaxed text-[#B5AEC9]/90">{mod.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
