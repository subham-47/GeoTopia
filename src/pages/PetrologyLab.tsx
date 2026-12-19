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
    subtitle: 'Streckeisen (1976) · Le Maitre et al. (2002)',
    description:
      'Interactive plutonic & volcanic modal classification workstation with M\' ≥ 90% ultramafic gate, layered vector labeling, zoom/pan, strict CSV batch validation, and publication exports.',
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
      <QapfStudio
        onBackToPetrology={() => navigate('/lab/petrology')}
        onBackToLab={() => navigate('/lab')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0E14] px-6 py-12 text-[#F1F5F9]">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#1F2633] pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#38BDF8]">
              GeoTopia Scientific Workstation
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">Petrology Lab</h1>
            <p className="mt-1.5 text-sm text-[#94A3B8]">
              IUGS igneous &amp; geochemical classification instruments.
            </p>
          </div>
          <button
            onClick={() => navigate('/lab')}
            className="rounded-lg border border-[#1F2633] bg-[#11151E] px-4 py-2 text-xs font-semibold text-[#F1F5F9] transition hover:border-[#38BDF8]"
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
                className={`flex flex-col items-start rounded-xl border p-6 text-left transition ${
                  isLive
                    ? 'cursor-pointer border-[#1F2633] bg-[#11151E] hover:border-[#38BDF8]'
                    : 'cursor-not-allowed border-[#1F2633]/60 bg-[#11151E]/50 opacity-55'
                }`}
              >
                <div className="mb-3 flex w-full items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                    {mod.tag}
                  </span>
                  <span className={`font-mono text-[11px] ${isLive ? 'text-[#38BDF8]' : 'text-[#64748B]'}`}>
                    {isLive ? 'Open Instrument →' : 'In Development'}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-[#F1F5F9]">{mod.title}</h2>
                <p className="mt-1 font-mono text-xs text-[#94A3B8]">{mod.subtitle}</p>
                <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">{mod.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
