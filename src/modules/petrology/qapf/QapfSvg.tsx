import React, { useRef, useState } from 'react';
import { QAPF_FIELDS, QapfField, RockMode } from './dataset';
import { CX, CY, HALF_H, HALF_W, SVG_H, SVG_W, qapfToSvg, svgToQapf } from './math';
import { BatchRow } from './batch';

interface QapfSvgProps {
  svgRef: React.RefObject<SVGSVGElement | null>;
  mode: RockMode;
  theme: 'dark' | 'paper';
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
  activeFieldId,
  markerPos,
  batchRows,
  blindMode = false,
  onPlotPoint,
  onSelectField,
}: QapfSvgProps) {
  const [dragging, setDragging] = useState(false);
  const [hoveredField, setHoveredField] = useState<QapfField | null>(null);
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

  const handlePointer = (e: React.PointerEvent<SVGSVGElement>) => {
    const coords = getSvgCoords(e);
    if (!coords) return;
    const qapf = svgToQapf(coords.x, coords.y);
    if (qapf) onPlotPoint(qapf);
  };

  const Q_TOP = qapfToSvg(100, 50);
  const A_LEFT = qapfToSvg(0, 0);
  const P_RIGHT = qapfToSvg(0, 100);
  const F_BOT = qapfToSvg(-100, 50);

  const markerSvg = markerPos ? qapfToSvg(markerPos.val, markerPos.pRatio) : null;

  const textPrimary = isDark ? '#FAF8FF' : '#19152C';
  const textMuted = isDark ? '#B5AEC9' : '#52525B';
  const borderColor = isDark ? '#48E2EF' : '#1E293B';

  return (
    <div className="relative w-full select-none">
      {/* Hover Preview Pill */}
      {hoveredField && !blindMode && (
        <div
          className={`pointer-events-none absolute left-3 top-3 z-10 rounded-xl border px-3 py-1.5 text-xs backdrop-blur-md transition ${
            isDark
              ? 'border-[#352D4A] bg-[#151322]/90 text-[#FAF8FF]'
              : 'border-[#E4DFF0] bg-white/95 text-[#19152C] shadow-sm'
          }`}
        >
          <span className="mr-2 font-mono font-bold text-[#48E2EF]">#{hoveredField.number}</span>
          <span className="font-semibold">
            {mode === 'plutonic' ? hoveredField.plutonicName : hoveredField.volcanicName}
          </span>
        </div>
      )}

      <svg
        ref={svgRef}
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        className="h-auto w-full touch-none"
        onPointerDown={(e) => {
          setDragging(true);
          handlePointer(e);
        }}
        onPointerMove={(e) => {
          if (dragging) handlePointer(e);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerLeave={() => {
          setDragging(false);
          setHoveredField(null);
        }}
      >
        <defs>
          <filter id="glowCyan" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Polygons */}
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
              stroke={isActive ? '#48E2EF' : isDark ? field.darkStroke : field.lightStroke}
              strokeWidth={isActive ? 2.6 : isHovered ? 2 : 1.1}
              fillOpacity={isActive ? 0.95 : isHovered ? 0.88 : isDark ? 0.78 : 0.85}
              className="cursor-pointer transition-opacity duration-150"
              onMouseEnter={() => setHoveredField(field)}
              onClick={(e) => {
                e.stopPropagation();
                onSelectField(field);
              }}
            />
          );
        })}

        {/* Outer Diamond Frame */}
        <polygon
          points={`${Q_TOP.x},${Q_TOP.y} ${P_RIGHT.x},${P_RIGHT.y} ${F_BOT.x},${F_BOT.y} ${A_LEFT.x},${A_LEFT.y}`}
          fill="none"
          stroke={borderColor}
          strokeWidth={2.2}
        />

        {/* Horizontal A-P Join */}
        <line
          x1={A_LEFT.x}
          y1={A_LEFT.y}
          x2={P_RIGHT.x}
          y2={P_RIGHT.y}
          stroke={borderColor}
          strokeWidth={1.8}
        />

        {/* Percentage Ticks along Q-A and A-F edges */}
        {[90, 60, 20, 5, -10, -60].map((val) => {
          const pt = qapfToSvg(val, 0);
          return (
            <g key={val}>
              <line
                x1={pt.x - 8}
                y1={pt.y}
                x2={pt.x}
                y2={pt.y}
                stroke={textMuted}
                strokeWidth={1.2}
              />
              <text
                x={pt.x - 12}
                y={pt.y + 4}
                textAnchor="end"
                fill={textMuted}
                fontSize="11.5"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="600"
              >
                {Math.abs(val)}%
              </text>
            </g>
          );
        })}

        {/* Field Labels (Enlarged & High-Contrast) */}
        {!blindMode &&
          QAPF_FIELDS.map((field) => {
            const label = mode === 'plutonic' ? field.shortPlutonic : field.shortVolcanic;
            const lines = label.split('\n');
            const pos = qapfToSvg(field.labelPos[0], field.labelPos[1]);

            // Narrow edge fields get clean side callouts with leader lines
            if (field.calloutSide) {
              const isLeft = field.calloutSide === 'left';
              const targetX = isLeft ? pos.x - 52 : pos.x + 52;
              const textX = isLeft ? targetX - 6 : targetX + 6;
              return (
                <g key={`lbl-${field.id}`} className="pointer-events-none">
                  <line
                    x1={pos.x}
                    y1={pos.y}
                    x2={targetX}
                    y2={pos.y}
                    stroke={isDark ? '#A17AFF' : '#475569'}
                    strokeWidth={1.2}
                    strokeDasharray="2,2"
                  />
                  <circle cx={pos.x} cy={pos.y} r={2.5} fill={isDark ? '#48E2EF' : '#1E293B'} />
                  <text
                    x={textX}
                    y={pos.y + 4}
                    textAnchor={isLeft ? 'end' : 'start'}
                    fill={textPrimary}
                    fontSize="12.5"
                    fontWeight="600"
                    fontFamily="Manrope, system-ui, sans-serif"
                  >
                    <tspan fill={isDark ? '#48E2EF' : '#2764F5'} fontFamily="IBM Plex Mono, monospace">
                      {field.number}{' '}
                    </tspan>
                    {lines.join(' ')}
                  </text>
                </g>
              );
            }

            // Internal labels
            const isNarrowBand = Math.abs(field.labelPos[0]) <= 6;
            const fontSize = isNarrowBand ? 10.5 : 12.5;
            return (
              <g key={`lbl-${field.id}`} className="pointer-events-none">
                <text
                  x={pos.x}
                  y={pos.y - (lines.length > 1 ? 4 : -4)}
                  textAnchor="middle"
                  fill={textPrimary}
                  fontSize={fontSize}
                  fontWeight="700"
                  fontFamily="Manrope, system-ui, sans-serif"
                  style={{
                    textShadow: isDark ? '0 1px 4px rgba(0,0,0,0.9)' : '0 1px 2px rgba(255,255,255,0.8)',
                  }}
                >
                  {lines.map((ln, idx) => (
                    <tspan key={idx} x={pos.x} dy={idx === 0 ? 0 : fontSize + 2}>
                      {idx === 0 ? `${field.number} · ${ln}` : ln}
                    </tspan>
                  ))}
                </text>
              </g>
            );
          })}

        {/* Apex Badges: Q, A, P, F */}
        {[
          { code: 'Q', name: 'Quartz', x: Q_TOP.x, y: Q_TOP.y - 24, dx: 24, anchor: 'start' as const },
          { code: 'F', name: 'Feldspathoids', x: F_BOT.x, y: F_BOT.y + 26, dx: 24, anchor: 'start' as const },
          { code: 'A', name: 'Alkali Feldspar', x: A_LEFT.x - 28, y: A_LEFT.y, dx: -22, anchor: 'end' as const },
          { code: 'P', name: 'Plagioclase', x: P_RIGHT.x + 28, y: P_RIGHT.y, dx: 22, anchor: 'start' as const },
        ].map((apex) => (
          <g key={apex.code}>
            <circle
              cx={apex.x}
              cy={apex.y}
              r={15}
              fill={isDark ? '#211C35' : '#19152C'}
              stroke={isDark ? '#48E2EF' : '#19152C'}
              strokeWidth={1.8}
            />
            <text
              x={apex.x}
              y={apex.y + 5}
              textAnchor="middle"
              fill="#FAF8FF"
              fontSize="14"
              fontWeight="800"
              fontFamily="IBM Plex Mono, monospace"
            >
              {apex.code}
            </text>
            <text
              x={apex.x + apex.dx}
              y={apex.y + 5}
              textAnchor={apex.anchor}
              fill={textPrimary}
              fontSize="13.5"
              fontWeight="700"
              fontFamily="Manrope, system-ui, sans-serif"
            >
              {apex.name}
            </text>
          </g>
        ))}

        {/* Batch Sample Markers */}
        {batchRows.map((row) => {
          if (row.result.status !== 'valid') return null;
          const val = row.result.half === 'APF' ? -row.result.normF : row.result.normQ;
          const pt = qapfToSvg(val, row.result.pRatio);
          return (
            <g key={`batch-${row.rowNumber}`} className="pointer-events-none">
              <circle
                cx={pt.x}
                cy={pt.y}
                r={5.5}
                fill="#E56CDB"
                stroke="#FAF8FF"
                strokeWidth={1.5}
              />
            </g>
          );
        })}

        {/* Active Live Plotter Marker */}
        {markerSvg && (
          <g className="pointer-events-none" filter={isDark ? 'url(#glowCyan)' : undefined}>
            <circle
              cx={markerSvg.x}
              cy={markerSvg.y}
              r={10}
              fill="none"
              stroke="#48E2EF"
              strokeWidth={2}
              opacity={0.85}
            />
            <circle
              cx={markerSvg.x}
              cy={markerSvg.y}
              r={5}
              fill="#FAF8FF"
              stroke="#090812"
              strokeWidth={1.5}
            />
          </g>
        )}
      </svg>
    </div>
  );
}
