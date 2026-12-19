import React, { useState } from 'react';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { QAPF_FIELDS, QapfField, RockMode } from './dataset';
import { SVG_H, SVG_W, qapfToSvg, svgToQapf } from './math';
import { BatchRow } from './batch';

export type LabelLayerMode = 'full' | 'numbers' | 'none';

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

  const vbW = SVG_W / zoom;
  const vbH = SVG_H / zoom;
  const vbX = (SVG_W - vbW) / 2 - pan.x;
  const vbY = (SVG_H - vbH) / 2 - pan.y;

  const Q_TOP = qapfToSvg(100, 50);
  const A_LEFT = qapfToSvg(0, 0);
  const P_RIGHT = qapfToSvg(0, 100);
  const F_BOT = qapfToSvg(-100, 50);

  const markerSvg = markerPos ? qapfToSvg(markerPos.val, markerPos.pRatio) : null;

  // GeoTopia Deep Blue & Pyrite Gold Visual System
  const inkPrimary = isDark ? '#F1F5F9' : '#0B2545';
  const inkSecondary = isDark ? '#94A3B8' : '#475569';
  const boundaryInternal = isDark ? 'rgba(226, 232, 240, 0.25)' : 'rgba(11, 37, 69, 0.26)';
  const boundaryOuter = isDark ? 'rgba(230, 198, 117, 0.72)' : '#0B2545';
  const leaderStroke = isDark ? 'rgba(148, 163, 184, 0.60)' : 'rgba(11, 37, 69, 0.50)';
  const accentBlue = isDark ? '#60A5FA' : '#134686';
  const pyriteGold = isDark ? '#E6C675' : '#C28E1C';
  const activeStroke = isDark ? '#E6C675' : '#134686';

  const effectiveLabels: LabelLayerMode = blindMode ? 'none' : labelMode;

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden select-none">
      {/* Unambiguous Cursor-Hover Readout */}
      {hoveredField && !blindMode && (
        <div
          className={`pointer-events-none absolute left-4 top-3 z-10 flex items-center gap-2 rounded-md border px-2.5 py-1 text-[11px] backdrop-blur-md ${
            isDark
              ? 'border-[#1E3F60] bg-[#0B2239]/95 text-[#E2E8F0]'
              : 'border-[#D8E2EE] bg-white/95 text-[#0B2545] shadow-sm'
          }`}
        >
          <span className="font-mono text-[10px] uppercase tracking-wider opacity-60">Cursor</span>
          <span className="font-mono font-semibold" style={{ color: pyriteGold }}>
            Field {hoveredField.number}
          </span>
          <span className="opacity-30">·</span>
          <span className="font-medium">
            {mode === 'plutonic' ? hoveredField.plutonicName : hoveredField.volcanicName}
          </span>
        </div>
      )}

      {/* Floating Zoom / Fit Controls */}
      <div
        className={`absolute bottom-3 left-4 z-10 flex items-center gap-1 rounded-lg border p-1 ${
          isDark
            ? 'border-[#1E3F60] bg-[#0B2239]/90 text-[#94A3B8]'
            : 'border-[#D8E2EE] bg-white/95 text-[#475569] shadow-sm'
        }`}
      >
        <button
          onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.2).toFixed(2)))}
          className="rounded p-1.5 transition hover:bg-black/5 hover:text-current"
          title="Zoom Out"
        >
          <ZoomOut className="h-3.5 w-3.5" />
        </button>
        <span className="min-w-[42px] text-center font-mono text-[11px]">
          {Math.round(zoom * 100)}%
        </span>
        <button
          onClick={() => setZoom((z) => Math.min(2.4, +(z + 0.2).toFixed(2)))}
          className="rounded p-1.5 transition hover:bg-black/5 hover:text-current"
          title="Zoom In"
        >
          <ZoomIn className="h-3.5 w-3.5" />
        </button>
        <div className="mx-0.5 h-3.5 w-px bg-current opacity-20" />
        <button
          onClick={resetView}
          className="rounded px-2 py-1 font-mono text-[10px] transition hover:bg-black/5"
          title="Fit Diagram to Viewport"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Subtle Citation Footer */}
      <div
        className={`pointer-events-none absolute bottom-3 right-4 hidden font-mono text-[10px] md:block ${
          isDark ? 'text-[#64748B]' : 'text-[#94A3B8]'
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
        {/* LAYER 1: Classification Polygons */}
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
                stroke={isActive ? activeStroke : boundaryInternal}
                strokeWidth={isActive ? 2.5 : isHovered ? 1.6 : 0.9}
                fillOpacity={isActive ? 1 : isHovered ? 0.93 : 0.88}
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
            strokeWidth={1.8}
          />
          <line
            x1={A_LEFT.x}
            y1={A_LEFT.y}
            x2={P_RIGHT.x}
            y2={P_RIGHT.y}
            stroke={boundaryOuter}
            strokeWidth={1.5}
          />
        </g>

        {/* LAYER 3: Percentage Reference Ticks */}
        <g id="layer-ticks" className="pointer-events-none">
          {[90, 60, 20, -60].map((val) => {
            const pt = qapfToSvg(val, 0);
            return (
              <g key={val}>
                <line x1={pt.x - 8} y1={pt.y} x2={pt.x} y2={pt.y} stroke={inkSecondary} strokeWidth={1.1} />
                <text
                  x={pt.x - 12}
                  y={pt.y + 3.5}
                  textAnchor="end"
                  fill={inkSecondary}
                  fontSize="10.5"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {Math.abs(val)}%
                </text>
              </g>
            );
          })}
        </g>

        {/* LAYER 4: Internal Field Labels */}
        {effectiveLabels !== 'none' && (
          <g id="layer-internal-labels" className="pointer-events-none">
            {QAPF_FIELDS.filter((f) => !f.calloutSide).map((field) => {
              const pos = qapfToSvg(field.labelPos[0], field.labelPos[1]);
              const isActive = activeFieldId === field.id;
              const isThinBand = Math.abs(field.labelPos[0]) <= 3;
              const isMediumBand = field.labelPos[0] === -5;
              const nameText = mode === 'plutonic' ? field.shortPlutonic : field.shortVolcanic;
              const lines = nameText.split('\n');

              if (effectiveLabels === 'numbers') {
                return (
                  <text
                    key={`num-${field.id}`}
                    x={pos.x}
                    y={pos.y + 4}
                    textAnchor="middle"
                    fill={isActive ? activeStroke : inkPrimary}
                    fontSize={isThinBand ? '10' : '12.5'}
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {field.number}
                  </text>
                );
              }

              if (isThinBand) {
                return (
                  <text
                    key={`lbl-${field.id}`}
                    x={pos.x}
                    y={pos.y + 3.5}
                    textAnchor="middle"
                    fill={isActive ? activeStroke : inkPrimary}
                    fontSize="9.8"
                    fontWeight="600"
                    fontFamily="Inter, Manrope, system-ui, sans-serif"
                  >
                    <tspan fill={inkSecondary} fontFamily="IBM Plex Mono, monospace" fontSize="9">
                      {field.number}{' '}
                    </tspan>
                    {lines.join(' ')}
                  </text>
                );
              }

              if (isMediumBand) {
                return (
                  <text
                    key={`lbl-${field.id}`}
                    x={pos.x}
                    y={pos.y - 2}
                    textAnchor="middle"
                    fill={isActive ? activeStroke : inkPrimary}
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="Inter, Manrope, system-ui, sans-serif"
                  >
                    <tspan x={pos.x} dy="0">
                      <tspan fill={inkSecondary} fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
                        {field.number}{' '}
                      </tspan>
                      {lines[0]}
                    </tspan>
                    {lines[1] && (
                      <tspan x={pos.x} dy="11">
                        {lines[1]}
                      </tspan>
                    )}
                  </text>
                );
              }

              const nameSize = field.id === '15' ? 12 : field.id === '1b' ? 11.5 : 11;
              return (
                <g key={`lbl-${field.id}`}>
                  <text
                    x={pos.x}
                    y={pos.y - (lines.length > 1 ? 11 : 7)}
                    textAnchor="middle"
                    fill={isActive ? activeStroke : inkSecondary}
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {field.number}
                  </text>
                  <text
                    x={pos.x}
                    y={pos.y + (lines.length > 1 ? 3 : 8)}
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

        {/* LAYER 5: External Elbow Callouts */}
        {effectiveLabels !== 'none' && (
          <g id="layer-external-callouts" className="pointer-events-none">
            {QAPF_FIELDS.filter((f) => f.calloutSide && f.calloutY !== undefined).map((field) => {
              const anchor = qapfToSvg(field.labelPos[0], field.labelPos[1]);
              const isLeft = field.calloutSide === 'left';
              const targetY = field.calloutY!;
              const endX = isLeft ? 185 : 915;
              const elbowX = isLeft ? Math.min(anchor.x - 16, endX + 34) : Math.max(anchor.x + 16, endX - 34);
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
                    stroke={isActive ? activeStroke : leaderStroke}
                    strokeWidth={isActive ? 1.6 : 1.15}
                  />
                  <circle
                    cx={anchor.x}
                    cy={anchor.y}
                    r={isActive ? 3 : 2.1}
                    fill={isActive ? activeStroke : inkSecondary}
                  />
                  <text
                    x={textX}
                    y={targetY + 4}
                    textAnchor={isLeft ? 'end' : 'start'}
                    fill={isActive ? activeStroke : inkPrimary}
                    fontSize="11.5"
                    fontWeight={isActive ? '700' : '500'}
                    fontFamily="Inter, Manrope, system-ui, sans-serif"
                  >
                    {effectiveLabels === 'full' && (
                      <tspan
                        fill={isActive ? pyriteGold : inkSecondary}
                        fontFamily="IBM Plex Mono, monospace"
                        fontSize="10.5"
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

        {/* LAYER 6: GeoTopia Deep Blue & Pyrite Gold Apex Badges */}
        <g id="layer-apices" className="pointer-events-none">
          {[
            { code: 'Q', name: 'Quartz', x: Q_TOP.x, y: Q_TOP.y - 24, dx: 20, anchor: 'start' as const },
            { code: 'F', name: 'Feldspathoids', x: F_BOT.x, y: F_BOT.y + 24, dx: 20, anchor: 'start' as const },
            { code: 'A', name: 'Alkali Feldspar', x: A_LEFT.x - 24, y: A_LEFT.y, dx: -20, anchor: 'end' as const },
            { code: 'P', name: 'Plagioclase', x: P_RIGHT.x + 24, y: P_RIGHT.y, dx: 20, anchor: 'start' as const },
          ].map((apex) => (
            <g key={apex.code}>
              <circle
                cx={apex.x}
                cy={apex.y}
                r={13.5}
                fill="#0B2545"
                stroke="#E6C675"
                strokeWidth={1.6}
              />
              <text
                x={apex.x}
                y={apex.y + 4.5}
                textAnchor="middle"
                fill="#E6C675"
                fontSize="12.5"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {apex.code}
              </text>
              <text
                x={apex.x + apex.dx}
                y={apex.y + 4.5}
                textAnchor={apex.anchor}
                fill={inkPrimary}
                fontSize="12.5"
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
            if (!row.result.canClassify || !row.result.coordinates) return null;
            const c = row.result.coordinates;
            const val = c.half === 'APF' ? -c.normF : c.normQ;
            const pt = qapfToSvg(val, c.pRatio ?? 50);
            return (
              <circle
                key={`batch-${row.rowNumber}`}
                cx={pt.x}
                cy={pt.y}
                r={4.5}
                fill="#C28E1C"
                stroke={isDark ? '#071A2B' : '#FFFFFF'}
                strokeWidth={1.5}
              />
            );
          })}
        </g>

        {/* LAYER 8: GeoTopia Blue + Pyrite Gold Precision Reticle */}
        {markerSvg && (
          <g id="layer-marker" className="pointer-events-none">
            <circle cx={markerSvg.x} cy={markerSvg.y} r={14} fill={pyriteGold} fillOpacity={0.18} />
            <line x1={markerSvg.x - 16} y1={markerSvg.y} x2={markerSvg.x - 8} y2={markerSvg.y} stroke={accentBlue} strokeWidth={1.6} />
            <line x1={markerSvg.x + 8} y1={markerSvg.y} x2={markerSvg.x + 16} y2={markerSvg.y} stroke={accentBlue} strokeWidth={1.6} />
            <line x1={markerSvg.x} y1={markerSvg.y - 16} x2={markerSvg.x} y2={markerSvg.y - 8} stroke={accentBlue} strokeWidth={1.6} />
            <line x1={markerSvg.x} y1={markerSvg.y + 8} x2={markerSvg.x} y2={markerSvg.y + 16} stroke={accentBlue} strokeWidth={1.6} />
            <circle cx={markerSvg.x} cy={markerSvg.y} r={6.8} fill="none" stroke={accentBlue} strokeWidth={2.2} />
            <circle cx={markerSvg.x} cy={markerSvg.y} r={3.2} fill="#E6C675" stroke="#0B2545" strokeWidth={1.3} />
          </g>
        )}
      </svg>
    </div>
  );
}
