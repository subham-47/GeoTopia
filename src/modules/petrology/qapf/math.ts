import { QAPF_FIELDS, QapfField, RockMode } from './dataset';

export interface ModalInput {
  Q: number;
  A: number;
  P: number;
  F: number;
  M: number; // Color index M' (0–100)
}

export interface ClassificationResult {
  status: 'valid' | 'ultramafic_gate' | 'invalid';
  reason?: string;
  half: 'QAP' | 'APF' | 'NONE';
  normQ: number;
  normA: number;
  normP: number;
  normF: number;
  pRatio: number; // P / (A + P) * 100
  field: QapfField | null;
  rockName: string;
  nearBoundary: string | null;
  warnings: string[];
}

// Spacious, cartographically balanced 1120x760 coordinate system
export const SVG_W = 1120;
export const SVG_H = 760;
export const CX = 560;
export const CY = 380;
export const HALF_W = 290;
export const HALF_H = 310;

export function qapfToSvg(val: number, pRatio: number): { x: number; y: number } {
  const absV = Math.min(100, Math.max(0, Math.abs(val)));
  const clampedP = Math.min(100, Math.max(0, pRatio));
  const y = CY - (val / 100) * HALF_H;
  const rowHalfWidth = HALF_W * (1 - absV / 100);
  const x = CX - rowHalfWidth + (clampedP / 100) * (2 * rowHalfWidth);
  return { x, y };
}

export function svgToQapf(x: number, y: number): { Q: number; A: number; P: number; F: number } | null {
  const val = ((CY - y) / HALF_H) * 100;
  if (val > 100 || val < -100) return null;
  const absV = Math.abs(val);
  const rowHalfWidth = HALF_W * (1 - absV / 100);
  if (rowHalfWidth < 0.5) {
    return val >= 0
      ? { Q: 100, A: 0, P: 0, F: 0 }
      : { Q: 0, A: 0, P: 0, F: 100 };
  }
  const relX = (x - (CX - rowHalfWidth)) / (2 * rowHalfWidth);
  if (relX < -0.02 || relX > 1.02) return null;
  const pRatio = Math.min(1, Math.max(0, relX));
  const remainder = 100 - absV;
  const P = +(remainder * pRatio).toFixed(1);
  const A = +(remainder * (1 - pRatio)).toFixed(1);
  if (val >= 0) {
    return { Q: +absV.toFixed(1), A, P, F: 0 };
  }
  return { Q: 0, A, P, F: +absV.toFixed(1) };
}

export function classifyQapf(input: ModalInput, mode: RockMode): ClassificationResult {
  const warnings: string[] = [];
  const Q = Math.max(0, Number.isFinite(input.Q) ? input.Q : 0);
  const A = Math.max(0, Number.isFinite(input.A) ? input.A : 0);
  const P = Math.max(0, Number.isFinite(input.P) ? input.P : 0);
  const F = Math.max(0, Number.isFinite(input.F) ? input.F : 0);
  const M = Math.min(100, Math.max(0, Number.isFinite(input.M) ? input.M : 0));

  // HARD GATE: IUGS Ultramafic cutoff (M' >= 90%)
  if (M >= 90) {
    return {
      status: 'ultramafic_gate',
      reason: `Mafic index M' = ${M.toFixed(1)}% (≥ 90%). Per IUGS rules (Le Maitre et al., 2002), QAPF is inapplicable; classify on the Ol–Opx–Cpx or Ol–Px–Hbl ultramafic ternary.`,
      half: 'NONE',
      normQ: 0,
      normA: 0,
      normP: 0,
      normF: 0,
      pRatio: 0,
      field: null,
      rockName: 'Ultramafic Rock (Outside QAPF Domain)',
      nearBoundary: null,
      warnings: ['Ultramafic gate triggered: QAPF classification suspended.'],
    };
  }

  let effQ = Q;
  let effF = F;
  if (Q > 0 && F > 0) {
    warnings.push('Quartz (Q) and Feldspathoids (F) are mutually exclusive in equilibrium; retaining dominant phase.');
    if (Q >= F) effF = 0;
    else effQ = 0;
  }

  const totalFelsic = effQ + A + P + effF;
  if (totalFelsic <= 0) {
    return {
      status: 'invalid',
      reason: 'Sum of felsic minerals (Q + A + P + F) is 0%. Enter positive modal percentages to classify.',
      half: 'NONE',
      normQ: 0,
      normA: 0,
      normP: 0,
      normF: 0,
      pRatio: 0,
      field: null,
      rockName: 'Insufficient Modal Data',
      nearBoundary: null,
      warnings,
    };
  }

  const normQ = (effQ / totalFelsic) * 100;
  const normA = (A / totalFelsic) * 100;
  const normP = (P / totalFelsic) * 100;
  const normF = (effF / totalFelsic) * 100;
  const apSum = normA + normP;
  const pRatio = apSum > 1e-9 ? (normP / apSum) * 100 : 50;

  let fieldId = '3b';
  const half: 'QAP' | 'APF' = normF > 0 ? 'APF' : 'QAP';

  if (half === 'QAP') {
    if (normQ > 90) fieldId = '1a';
    else if (normQ > 60) fieldId = '1b';
    else if (normQ >= 20) {
      if (pRatio <= 10) fieldId = '2';
      else if (pRatio <= 35) fieldId = '3a';
      else if (pRatio <= 65) fieldId = '3b';
      else if (pRatio <= 90) fieldId = '4';
      else fieldId = '5';
    } else if (normQ >= 5) {
      if (pRatio <= 10) fieldId = '6*';
      else if (pRatio <= 35) fieldId = '7*';
      else if (pRatio <= 65) fieldId = '8*';
      else if (pRatio <= 90) fieldId = '9*';
      else fieldId = '10*';
    } else {
      if (pRatio <= 10) fieldId = '6';
      else if (pRatio <= 35) fieldId = '7';
      else if (pRatio <= 65) fieldId = '8';
      else if (pRatio <= 90) fieldId = '9';
      else fieldId = '10';
    }
  } else {
    if (normF > 60) fieldId = '15';
    else if (normF >= 10) {
      if (pRatio <= 10) fieldId = '11';
      else if (pRatio <= 50) fieldId = '12';
      else if (pRatio <= 90) fieldId = '13';
      else fieldId = '14';
    } else {
      if (pRatio <= 10) fieldId = "6'";
      else if (pRatio <= 35) fieldId = "7'";
      else if (pRatio <= 65) fieldId = "8'";
      else if (pRatio <= 90) fieldId = "9'";
      else fieldId = "10'";
    }
  }

  // Detect boundary-adjacent compositions (within ±1.5% of an IUGS boundary)
  const nearParts: string[] = [];
  if (half === 'QAP') {
    for (const b of [5, 20, 60, 90]) {
      if (Math.abs(normQ - b) <= 1.5) nearParts.push(`Q = ${b}%`);
    }
    if (normQ <= 60) {
      for (const p of [10, 35, 65, 90]) {
        if (Math.abs(pRatio - p) <= 1.5) nearParts.push(`P/(A+P) = ${p}%`);
      }
    }
  } else {
    for (const b of [10, 60]) {
      if (Math.abs(normF - b) <= 1.5) nearParts.push(`F = ${b}%`);
    }
    const pBounds = normF >= 10 ? [10, 50, 90] : [10, 35, 65, 90];
    if (normF <= 60) {
      for (const p of pBounds) {
        if (Math.abs(pRatio - p) <= 1.5) nearParts.push(`P/(A+P) = ${p}%`);
      }
    }
  }

  const field = QAPF_FIELDS.find((f) => f.id === fieldId) || null;
  let rockName = field ? (mode === 'plutonic' ? field.plutonicName : field.volcanicName) : 'Unclassified';

  if (fieldId === '10' && mode === 'plutonic' && M < 10) {
    rockName = "Anorthosite (Field 10, M' < 10%)";
  } else if (fieldId === '5' && mode === 'plutonic' && M < 10) {
    warnings.push("M' < 10% in Field 5: Leucocratic sodic tonalite is termed Trondhjemite.");
  }

  return {
    status: 'valid',
    half,
    normQ,
    normA,
    normP,
    normF,
    pRatio,
    field,
    rockName,
    nearBoundary: nearParts.length > 0 ? `Boundary-adjacent (${nearParts.join(', ')})` : null,
    warnings,
  };
}
