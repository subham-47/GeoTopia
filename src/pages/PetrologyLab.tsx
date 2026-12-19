import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

type PetrologyModule = {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  src: string;
  status: 'live' | 'coming-soon';
};

const PETROLOGY_MODULES: PetrologyModule[] = [
  {
    id: 'qapf',
    title: 'QAPF Classification',
    subtitle: "Plutonic & Volcanic IUGS Modal Studio (M' < 90%)",
    tag: 'IUGS Modal',
    src: '/petrology/qapf/index.html',
    status: 'live',
  },
  {
    id: 'tas',
    title: 'TAS Diagram',
    subtitle: 'Total Alkali–Silica Volcanic Classification',
    tag: 'Geochemical',
    src: '/petrology/tas/index.html',
    status: 'coming-soon',
  },
  {
    id: 'ultramafic',
    title: 'Ultramafic Ternaries',
    subtitle: "Ol–Opx–Cpx & Ol–Px–Hbl (M' ≥ 90%)",
    tag: 'IUGS Modal',
    src: '/petrology/ultramafic/index.html',
    status: 'coming-soon',
  },
  {
    id: 'gabbroic',
    title: 'Gabbroic Rocks',
    subtitle: 'Pl–Px–Ol & Pl–Opx–Cpx Ternaries',
    tag: 'IUGS Modal',
    src: '/petrology/gabbroic/index.html',
    status: 'coming-soon',
  },
];

export default function PetrologyLab() {
  const { toolId } = useParams<{ toolId?: string }>();
  const navigate = useNavigate();

  const activeModule = PETROLOGY_MODULES.find(
    (m) => m.id === toolId && m.status === 'live'
  );

  // Listen for navigation requests sent from inside the iframe studios
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.data?.type === 'GEOTOPIA_NAV' && typeof e.data.path === 'string') {
        navigate(e.data.path);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [navigate]);

  // Mode 1: Fullscreen Interactive Studio Viewer (/lab/petrology/:toolId)
  if (activeModule) {
    return (
      <div className="fixed inset-0 flex flex-col bg-[#071A2B]">
        <div className="flex h-11 items-center justify-between border-b border-[#E6C675]/25 bg-[#071A2B] px-3 text-sm text-[#F4F1E8]">
          <button
            onClick={() => navigate('/lab/petrology')}
            className="rounded-full border border-[#E6C675]/40 bg-[#E6C675]/10 px-3 py-1 text-xs font-semibold text-[#E6C675] hover:bg-[#E6C675]/20"
          >
            ← Petrology Lab
          </button>
          <span className="font-semibold tracking-wide">{activeModule.title}</span>
          <button
            onClick={() => navigate('/lab')}
            className="text-xs text-[#A8BACB] hover:text-[#F4F1E8]"
          >
            Lab Hub
          </button>
        </div>

        <iframe
          src={activeModule.src}
          title={activeModule.title}
          className="h-full w-full flex-1 border-0"
        />
      </div>
    );
  }

  // Mode 2: Petrology Lab Hub Grid (/lab/petrology)
  return (
    <div className="min-h-screen bg-[#071A2B] px-6 py-10 text-[#F4F1E8]">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#E6C675]">
              GeoTopia Interactive Studio
            </p>
            <h1 className="mt-1 text-3xl font-bold">Petrology Lab</h1>
            <p className="mt-2 text-sm text-[#A8BACB]">
              IUGS igneous &amp; geochemical classification diagrams.
            </p>
          </div>
          <button
            onClick={() => navigate('/lab')}
            className="rounded-full border border-[#E6C675]/40 bg-[#E6C675]/10 px-4 py-2 text-xs font-semibold text-[#E6C675] hover:bg-[#E6C675]/20"
          >
            ← Back to Lab Hub
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PETROLOGY_MODULES.map((mod) => {
            const isLive = mod.status === 'live';
            return (
              <button
                key={mod.id}
                disabled={!isLive}
                onClick={() => isLive && navigate(`/lab/petrology/${mod.id}`)}
                className={`flex flex-col items-start rounded-xl border p-5 text-left transition ${
                  isLive
                    ? 'cursor-pointer border-[#E6C675]/30 bg-[#0E2A44] hover:border-[#E6C675] hover:bg-[#153757]'
                    : 'cursor-not-allowed border-white/10 bg-[#0A2136]/60 opacity-60'
                }`}
              >
                <div className="mb-3 flex w-full items-center justify-between">
                  <span className="rounded-full bg-[#E6C675]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#E6C675]">
                    {mod.tag}
                  </span>
                  <span className="font-mono text-[11px] text-[#A8BACB]">
                    {isLive ? 'Live →' : 'Coming Soon'}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-[#F4F1E8]">{mod.title}</h2>
                <p className="mt-1 text-xs text-[#A8BACB]">{mod.subtitle}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
