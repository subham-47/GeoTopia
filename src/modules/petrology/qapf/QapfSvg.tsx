import React, { useState } from 'react';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { QAPF_FIELDS, QapfField, RockMode } from './dataset';
import { SVG_H, SVG_W, qapfToSvg, svgToQapf } from './math';
import { BatchRow } from './batch';

export type LabelLayerMode = 'full' | 'numbers' | 'clean';

interface QapfSvgProps {
  svgRef: React.RefObject<SVGSVGElement | null>;
  mode: RockMode;
  theme: 'dark' | 'paper';
  labelMode: LabelLayerMode;
  activeFieldId: string | null;
  markerPos: { val: number; pRatio: number } | null;
  batchRows: BatchRow[];
  blindMode?: boolean;
  onPlotPoint: (pt: { Q: number; A: number; P: number; F: number }) => void;
  onSelectField: (field: QapfField) => void;
}

export default function QapfSvg({
  svgRef,
  mode,
  theme,
  labelMode,
  activeFieldId,
  markerPos,
  batchRows,
  blindMode = false,
  onPlotPoint,
  onSelectField,
}: QapfSvgProps) {
  const [dragging, setDragging] = useState(false);
  const [hoveredField, setHoveredField] = useState<QapfField | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [panning, setPanning] = useState<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  const isDark = theme === 'dark';

  const getSvgCoords = (e: React.PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return null;
    return pt.matrixTransform(ctm.inverse());
  };

  const handlePlot = (e: React.PointerEvent<SVGSVGElement>) => {
    const coords = getSvgCoords(e);
    if (!coords) return;
    const qapf = svgToQapf(coords.x, coords.y);
    if (qapf) onPlotPoint(qapf);
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  // Compute dynamic viewBox for crisp vector zoom & pan
  const vbW = SVG_W / zoom;
  const vbH = SVG_H / zoom;
  const vbX = (SVG_W - vbW) / 2 - pan.x;
  const vbY = (SVG_H - vbH) / 2 - pan.y;

  const Q_TOP = qapfToSvg(100, 50);
  const A_LEFT = qapfToSvg(0, 0);
  const P_RIGHT = qapfToSvg(0, 100);
  const F_BOT = qapfToSvg(-100, 50);

  const markerSvg = markerPos ? qapfToSvg(markerPos.val, markerPos.pRatio) : null;

  const inkPrimary = isDark ? '#F1F5F9' : '#18181B';
  const inkSecondary = isDark ? '#94A3B8' : '#52525B';
  const inkSubtle = isDark ? '#64748B' : '#71717A';
  const boundaryInternal = isDark ? 'rgba(226, 232, 240, 0.24)' : 'rgba(24, 24, 27, 0.24)';
  const boundaryOuter = isDark ? 'rgba(226, 232, 240, 0.72)' : '#18181B';
  const leaderStroke = isDark ? 'rgba(148, 163, 184, 0.45)' : 'rgba(82, 82, 91, 0.45)';
  const accentCyan = isDark ? '#38BDF8' : '#0284C7';

  const effectiveLabels: LabelLayerMode = blindMode ? 'clean' : labelMode;

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden select-none">
      {/* Compact Scientific Hover Preview (Top-Left) */}
      {hoveredField && !blindMode && (
        <div
          className={`pointer-events-none absolute left-4 top-3 z-10 flex items-center gap-2.5 rounded-lg border px-3 py-1.5 text-xs backdrop-blur-md ${
            isDark
              ? 'border-[#1F2633] bg-[#11151E]/95 text-[#F1F5F9]'
              : 'border-[#E2E0D8] bg-white/95 text-[#18181B] shadow-sm'
          }`}
        >
          <span className="font-mono text-[11px] font-semibold" style={{ color: accentCyan }}>
            Field {hoveredField.number}
          </span>
          <span className="h-3 w-px bg-current opacity-20" />
          <span className="font-medium">
            {mode === 'plutonic' ? hoveredField.plutonicName : hoveredField.volcanicName}
          </span>
          <span className="hidden font-mono text-[10px] opacity-60 sm:inline">
            P/(A+P) {hoveredField.pRatioRange}
          </span>
        </div>
      )}

      {/* Floating Zoom / View Instrument Controls (Bottom-Left) */}
      <div
        className={`absolute bottom-3 left-4 z-10 flex items-center gap-1 rounded-lg border p-1 ${
          isDark
            ? 'border-[#1F2633] bg-[#11151E]/90 text-[#94A3B8]'
            : 'border-[#E2E0D8] bg-white/90 text-[#52525B] shadow-sm'
        }`}
      >
        <button
          onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.2).toFixed(2)))}
          className="rounded p-1.5 transition hover:bg-white/10 hover:text-current"
          title="Zoom Out"
        >
          <ZoomOut className="h-3.5 w-3.5" />
        </button>
        <span className="min-w-[42px] text-center font-mono text-[11px]">
          {Math.round(zoom * 100)}%
        </span>
        <button
          onClick={() => setZoom((z) => Math.min(2.4, +(z + 0.2).toFixed(2)))}
          className="rounded p-1.5 transition hover:bg-white/10 hover:text-current"
          title="Zoom In"
        >
          <ZoomIn className="h-3.5 w-3.5" />
        </button>
        <div className="mx-0.5 h-3.5 w-px bg-current opacity-20" />
        <button
          onClick={resetView}
          className="rounded px-2 py-1 font-mono text-[10px] transition hover:bg-white/10"
          title="Fit Diagram to Viewport (R)"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Subtle Citation Watermark (Bottom-Right) */}
      <div
        className={`pointer-events-none absolute bottom-3 right-4 hidden font-mono text-[10px] md:block ${
          isDark ? 'text-[#475569]' : 'text-[#A1A1AA]'
        }`}
      >
        IUGS · Streckeisen (1976) · Le Maitre et al. (2002)
      </div>

      <svg
        ref={svgRef}
        viewBox={`${vbX.toFixed(1)} ${vbY.toFixed(1)} ${vbW.toFixed(1)} ${vbH.toFixed(1)}`}
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full touch-none"
        onWheel={(e) => {
          if (e.ctrlKey || e.metaKey || zoom > 1) {
            e.preventDefault();
            const delta = e.deltaY < 0 ? 0.15 : -0.15;
            setZoom((z) => Math.min(2.4, Math.max(0.85, +(z + delta).toFixed(2))));
          }
        }}
        onPointerDown={(e) => {
          if (e.button === 1 || e.shiftKey) {
            setPanning({ startX: e.clientX, startY: e.clientY, origX: pan.x, origY: pan.y });
            return;
          }
          setDragging(true);
          handlePlot(e);
        }}
        onPointerMove={(e) => {
          if (panning) {
            setPan({
              x: panning.origX + (e.clientX - panning.startX) / zoom,
              y: panning.origY + (e.clientY - panning.startY) / zoom,
            });
            return;
          }
          if (dragging) handlePlot(e);
        }}
        onPointerUp={() => {
          setDragging(false);
          setPanning(null);
        }}
        onPointerLeave={() => {
          setDragging(false);
          setPanning(null);
          setHoveredField(null);
        }}
      >
        {/* LAYER 1: Restrained Classification Polygons */}
        <g id="layer-polygons">
          {QAPF_FIELDS.map((field) => {
            const pts = field.polygon
              .map(([v, p]) => {
                const { x, y } = qapfToSvg(v, p);
                return `${x.toFixed(1)},${y.toFixed(1)}`;
              })
              .join(' ');
            const isActive = activeFieldId === field.id;
            const isHovered = hoveredField?.id === field.id;

            return (
              <polygon
                key={field.id}
                points={pts}
                fill={isDark ? field.darkFill : field.lightFill}
                stroke={isActive ? accentCyan : boundaryInternal}
                strokeWidth={isActive ? 2.2 : isHovered ? 1.5 : 0.85}
                fillOpacity={isActive ? 1 : isHovered ? 0.92 : 0.85}
                className="cursor-pointer transition-opacity duration-150"
                onMouseEnter={() => setHoveredField(field)}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectField(field);
                }}
              />
            );
          })}
        </g>

        {/* LAYER 2: Primary Frame & A-P Join */}
        <g id="layer-frame" className="pointer-events-none">
          <polygon
            points={`${Q_TOP.x},${Q_TOP.y} ${P_RIGHT.x},${P_RIGHT.y} ${F_BOT.x},${F_BOT.y} ${A_LEFT.x},${A_LEFT.y}`}
            fill="none"
            stroke={boundaryOuter}
            strokeWidth={1.7}
          />
          <line
            x1={A_LEFT.x}
            y1={A_LEFT.y}
            x2={P_RIGHT.x}
            y2={P_RIGHT.y}
            stroke={boundaryOuter}
            strokeWidth={1.4}
          />
        </g>

        {/* LAYER 3: Reference Ticks (Uncluttered Positions) */}
        <g id="layer-ticks" className="pointer-events-none">
          {[90, 60, 20, -60].map((val) => {
            const pt = qapfToSvg(val, 0);
            return (
              <g key={val}>
                <line x1={pt.x - 7} y1={pt.y} x2={pt.x} y2={pt.y} stroke={inkSubtle} strokeWidth={1} />
                <text
                  x={pt.x - 11}
                  y={pt.y + 3.5}
                  textAnchor="end"
                  fill={inkSubtle}
                  fontSize="10"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {Math.abs(val)}%
                </text>
              </g>
            );
          })}
          {/* P/(A+P) reference ticks along Q=60% and F=60% */}
          {[10, 35, 65, 90].map((p) => {
            const pt = qapfToSvg(20, p);
            return (
              <circle
                key={`p-${p}`}
                cx={pt.x}
                cy={pt.y}
                r={1.6}
                fill={inkSubtle}
                opacity={0.7}
              />
            );
          })}
        </g>

        {/* LAYER 4: Internal Field Numbers & Names (Zero-Collision Geometry) */}
        {effectiveLabels !== 'clean' && (
          <g id="layer-internal-labels" className="pointer-events-none">
            {QAPF_FIELDS.filter((f) => !f.calloutSide).map((field) => {
              const pos = qapfToSvg(field.labelPos[0], field.labelPos[1]);
              const isActive = activeFieldId === field.id;
              const isThinBand = Math.abs(field.labelPos[0]) <= 3; // Q = 0–5% (15.5px tall)
              const isMediumBand = field.labelPos[0] === -5; // F = 0–10% (31px tall)
              const nameText = mode === 'plutonic' ? field.shortPlutonic : field.shortVolcanic;
              const lines = nameText.split('\n');

              if (effectiveLabels === 'numbers') {
                return (
                  <text
                    key={`num-${field.id}`}
                    x={pos.x}
                    y={pos.y + 3.5}
                    textAnchor="middle"
                    fill={isActive ? accentCyan : inkPrimary}
                    fontSize={isThinBand ? '9.5' : '11.5'}
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {field.number}
                  </text>
                );
              }

              // Thin Q=0-5% strip (15.5px tall): Crisp single-line "7  Syenite"
              if (isThinBand) {
                return (
                  <text
                    key={`lbl-${field.id}`}
                    x={pos.x}
                    y={pos.y + 3.2}
                    textAnchor="middle"
                    fill={isActive ? accentCyan : inkPrimary}
                    fontSize="9.2"
                    fontWeight="600"
                    fontFamily="Inter, Manrope, system-ui, sans-serif"
                  >
                    <tspan fill={inkSecondary} fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
                      {field.number}{' '}
                    </tspan>
                    {lines.join(' ')}
                  </text>
                );
              }

              // Medium F=0-10% strip (31px tall): Compact 2-line label
              if (isMediumBand) {
                return (
                  <text
                    key={`lbl-${field.id}`}
                    x={pos.x}
                    y={pos.y - 2}
                    textAnchor="middle"
                    fill={isActive ? accentCyan : inkPrimary}
                    fontSize="8.8"
                    fontWeight="600"
                    fontFamily="Inter, Manrope, system-ui, sans-serif"
                  >
                    <tspan x={pos.x} dy="0">
                      <tspan fill={inkSecondary} fontFamily="IBM Plex Mono, monospace" fontSize="8">
                        {field.number}{' '}
                      </tspan>
                      {lines[0]}
                    </tspan>
                    {lines[1] && (
                      <tspan x={pos.x} dy="10.2">
                        {lines[1]}
                      </tspan>
                    )}
                  </text>
                );
              }

              // Spacious fields (1b, 3a, 3b, 4, 7*, 8*, 9*, 12, 13, 15): Separated number + name hierarchy
              const nameSize = field.id === '15' || field.id === '1b' ? 11 : 10;
              return (
                <g key={`lbl-${field.id}`}>
                  <text
                    x={pos.x}
                    y={pos.y - (lines.length > 1 ? 10 : 6)}
                    textAnchor="middle"
                    fill={isActive ? accentCyan : inkSecondary}
                    fontSize="9"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {field.number}
                  </text>
                  <text
                    x={pos.x}
                    y={pos.y + (lines.length > 1 ? 3 : 7)}
                    textAnchor="middle"
                    fill={inkPrimary}
                    fontSize={nameSize}
                    fontWeight="600"
                    fontFamily="Inter, Manrope, system-ui, sans-serif"
                  >
                    {lines.map((ln, idx) => (
                      <tspan key={idx} x={pos.x} dy={idx === 0 ? 0 : nameSize + 2.5}>
                        {ln}
                      </tspan>
                    ))}
                  </text>
                </g>
              );
            })}
          </g>
        )}

        {/* LAYER 5: Controlled Elbow-Routed External Callouts (Min 32px Spacing) */}
        {effectiveLabels !== 'clean' && (
          <g id="layer-external-callouts" className="pointer-events-none">
            {QAPF_FIELDS.filter((f) => f.calloutSide && f.calloutY !== undefined).map((field) => {
              const anchor = qapfToSvg(field.labelPos[0], field.labelPos[1]);
              const isLeft = field.calloutSide === 'left';
              const targetY = field.calloutY!;
              const endX = isLeft ? 210 : 910;
              const elbowX = isLeft ? Math.min(anchor.x - 18, endX + 36) : Math.max(anchor.x + 18, endX - 36);
              const textX = isLeft ? endX - 8 : endX + 8;
              const isActive = activeFieldId === field.id;
              const labelText =
                effectiveLabels === 'numbers'
                  ? `Field ${field.number}`
                  : mode === 'plutonic'
                  ? field.calloutPlutonic || field.plutonicName
                  : field.calloutVolcanic || field.volcanicName;

              return (
                <g key={`call-${field.id}`}>
                  <path
                    d={`M ${anchor.x.toFixed(1)},${anchor.y.toFixed(1)} L ${elbowX.toFixed(1)},${targetY.toFixed(1)} L ${endX.toFixed(1)},${targetY.toFixed(1)}`}
                    fill="none"
                    stroke={isActive ? accentCyan : leaderStroke}
                    strokeWidth={isActive ? 1.4 : 0.9}
                  />
                  <circle
                    cx={anchor.x}
                    cy={anchor.y}
                    r={isActive ? 2.6 : 1.8}
                    fill={isActive ? accentCyan : inkSecondary}
                  />
                  <text
                    x={textX}
                    y={targetY + 3.5}
                    textAnchor={isLeft ? 'end' : 'start'}
                    fill={isActive ? accentCyan : inkPrimary}
                    fontSize="11"
                    fontWeight={isActive ? '600' : '500'}
                    fontFamily="Inter, Manrope, system-ui, sans-serif"
                  >
                    {effectiveLabels === 'full' && (
                      <tspan
                        fill={isActive ? accentCyan : inkSecondary}
                        fontFamily="IBM Plex Mono, monospace"
                        fontSize="10"
                        fontWeight="600"
                      >
                        {field.number}{' '}
                      </tspan>
                    )}
                    {labelText}
                  </text>
                </g>
              );
            })}
          </g>
        )}

        {/* LAYER 6: Clean Apex Badges (Q, A, P, F) */}
        <g id="layer-apices" className="pointer-events-none">
          {[
            { code: 'Q', name: 'Quartz', x: Q_TOP.x, y: Q_TOP.y - 26, dx: 20, anchor: 'start' as const },
            { code: 'F', name: 'Feldspathoids', x: F_BOT.x, y: F_BOT.y + 26, dx: 20, anchor: 'start' as const },
            { code: 'A', name: 'Alkali Feldspar', x: A_LEFT.x - 26, y: A_LEFT.y, dx: -20, anchor: 'end' as const },
            { code: 'P', name: 'Plagioclase', x: P_RIGHT.x + 26, y: P_RIGHT.y, dx: 20, anchor: 'start' as const },
          ].map((apex) => (
            <g key={apex.code}>
              <circle
                cx={apex.x}
                cy={apex.y}
                r={13}
                fill={isDark ? '#11151E' : '#18181B'}
                stroke={isDark ? '#475569' : '#18181B'}
                strokeWidth={1.4}
              />
              <text
                x={apex.x}
                y={apex.y + 4.5}
                textAnchor="middle"
                fill="#F8FAFC"
                fontSize="12"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {apex.code}
              </text>
              <text
                x={apex.x + apex.dx}
                y={apex.y + 4}
                textAnchor={apex.anchor}
                fill={inkPrimary}
                fontSize="12"
                fontWeight="700"
                fontFamily="Inter, Manrope, system-ui, sans-serif"
              >
                {apex.name}
              </text>
            </g>
          ))}
        </g>

        {/* LAYER 7: Batch Sample Points */}
        <g id="layer-batch" className="pointer-events-none">
          {batchRows.map((row) => {
            if (row.result.status !== 'valid') return null;
            const val = row.result.half === 'APF' ? -row.result.normF : row.result.normQ;
            const pt = qapfToSvg(val, row.result.pRatio);
            return (
              <circle
                key={`batch-${row.rowNumber}`}
                cx={pt.x}
                cy={pt.y}
                r={4.5}
                fill="#F59E0B"
                stroke={isDark ? '#0B0E14' : '#FFFFFF'}
                strokeWidth={1.4}
              />
            );
          })}
        </g>

        {/* LAYER 8: High-Prominence Sample Reticle */}
        {markerSvg && (
          <g id="layer-marker" className="pointer-events-none">
            {/* Outer subtle selection halo */}
            <circle cx={markerSvg.x} cy={markerSvg.y} r={14} fill={accentCyan} fillOpacity={0.14} />
            {/* Precision crosshair ticks */}
            <line x1={markerSvg.x - 16} y1={markerSvg.y} x2={markerSvg.x - 8} y2={markerSvg.y} stroke={accentCyan} strokeWidth={1.4} />
            <line x1={markerSvg.x + 8} y1={markerSvg.y} x2={markerSvg.x + 16} y2={markerSvg.y} stroke={accentCyan} strokeWidth={1.4} />
            <line x1={markerSvg.x} y1={markerSvg.y - 16} x2={markerSvg.x} y2={markerSvg.y - 8} stroke={accentCyan} strokeWidth={1.4} />
            <line x1={markerSvg.x} y1={markerSvg.y + 8} x2={markerSvg.x} y2={markerSvg.y + 16} stroke={accentCyan} strokeWidth={1.4} />
            {/* Outer ring & crisp center core */}
            <circle cx={markerSvg.x} cy={markerSvg.y} r={6.5} fill="none" stroke={accentCyan} strokeWidth={2} />
            <circle cx={markerSvg.x} cy={markerSvg.y} r={3} fill="#FFFFFF" stroke="#0B0E14" strokeWidth={1.2} />
          </g>
        )}
      </svg>
    </div>
  );
}
