import { QAPF_FIELDS, QapfField, RockMode } from './dataset';

export type InputMode = 'raw' | 'normalized';
export type ValidationStatus = 'valid' | 'incomplete' | 'invalid_sum' | 'qf_conflict' | 'empty';
export type DomainStatus = 'qapf_eligible' | 'ultramafic_excluded';

export interface ModalInput {
  Q: number;
  A: number;
  P: number;
  F: number;
  M: number; // Color index M' (0–100)
}

export interface NormalizedCoordinates {
  half: 'QAP' | 'APF';
  normQ: number;
  normA: number;
  normP: number;
  normF: number;
  pRatio: number | null; // null when A + P = 0 (prevents division by zero)
}

export interface BoundaryDiagnostic {
  summary: string;
  explanation: string;
}

export interface ClassificationResult {
  // Stage 1–2: Input & Validation
  inputMode: InputMode;
  felsicSum: number;
  totalModalSum: number;
  validationStatus: ValidationStatus;
  validationMessage: string | null;

  // Stage 3: Normalized QAPF Coordinates (preserved even when M' >= 90%, null only if uncomputable/invalid)
  coordinates: NormalizedCoordinates | null;

  // Stage 4: Domain Eligibility (decoupled from coordinate calculation)
  domainStatus: DomainStatus;
  domainMessage: string | null;

  // Stage 5–6: Final Classification
  canClassify: boolean;
  field: QapfField | null;
  rockName: string;
  boundaryDiagnostic: BoundaryDiagnostic | null;
  warnings: string[];
}

// Larger, balanced 1100x740 coordinate system
export const SVG_W = 1100;
export const SVG_H = 740;
export const CX = 550;
export const CY = 370;
export const HALF_W = 310;
export const HALF_H = 325;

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

/**
 * Helper to normalize a raw modal composition to 100%
 */
export function normalizeModalInput(input: ModalInput, mode: InputMode): ModalInput {
  const Q = Math.max(0, Number.isFinite(input.Q) ? input.Q : 0);
  const A = Math.max(0, Number.isFinite(input.A) ? input.A : 0);
  const P = Math.max(0, Number.isFinite(input.P) ? input.P : 0);
  const F = Math.max(0, Number.isFinite(input.F) ? input.F : 0);
  const M = Math.min(100, Math.max(0, Number.isFinite(input.M) ? input.M : 0));

  // Resolve Q-F conflict by keeping the larger component
  const effQ = Q >= F ? Q : 0;
  const effF = F > Q ? F : 0;

  if (mode === 'normalized') {
    const fSum = effQ + A + P + effF;
    if (fSum <= 0) return { Q: 30, A: 20, P: 50, F: 0, M };
    return {
      Q: +((effQ / fSum) * 100).toFixed(1),
      A: +((A / fSum) * 100).toFixed(1),
      P: +((P / fSum) * 100).toFixed(1),
      F: +((effF / fSum) * 100).toFixed(1),
      M,
    };
  }

  // Raw mode: scale Q+A+P+F+M to 100%
  const total = effQ + A + P + effF + M;
  if (total <= 0) return { Q: 26, A: 17, P: 43, F: 0, M: 14 };
  return {
    Q: +((effQ / total) * 100).toFixed(1),
    A: +((A / total) * 100).toFixed(1),
    P: +((P / total) * 100).toFixed(1),
    F: +((effF / total) * 100).toFixed(1),
    M: +((M / total) * 100).toFixed(1),
  };
}

/**
 * 7-Stage Authoritative IUGS QAPF Engine (Streckeisen 1976; Le Maitre et al. 2002)
 */
export function classifyQapf(
  input: ModalInput,
  rockMode: RockMode,
  inputMode: InputMode = 'raw'
): ClassificationResult {
  const warnings: string[] = [];

  // Stage 1: Sanitize numeric values
  const Q = Math.max(0, Number.isFinite(input.Q) ? input.Q : 0);
  const A = Math.max(0, Number.isFinite(input.A) ? input.A : 0);
  const P = Math.max(0, Number.isFinite(input.P) ? input.P : 0);
  const F = Math.max(0, Number.isFinite(input.F) ? input.F : 0);
  const M = Math.min(100, Math.max(0, Number.isFinite(input.M) ? input.M : 0));

  const felsicSum = +(Q + A + P + F).toFixed(2);
  const totalModalSum = +(felsicSum + M).toFixed(2);

  // Stage 4 (evaluated independently so UI always knows M' domain status)
  const domainStatus: DomainStatus = M >= 90 ? 'ultramafic_excluded' : 'qapf_eligible';
  const domainMessage =
    domainStatus === 'ultramafic_excluded'
      ? `Mafic index M' = ${M.toFixed(1)}% (≥ 90.0%). Per IUGS rules (Le Maitre et al., 2002), QAPF classification is suspended; classify on the Ol–Opx–Cpx or Ol–Px–Hbl ultramafic ternary.`
      : null;

  // Stage 2: Strict Input Validation
  if (Q > 0 && F > 0) {
    return {
      inputMode,
      felsicSum,
      totalModalSum,
      validationStatus: 'qf_conflict',
      validationMessage: `Quartz (${Q}%) and Feldspathoids (${F}%) cannot coexist in equilibrium QAPF modal classification. Set either Q or F to 0%.`,
      coordinates: null,
      domainStatus,
      domainMessage,
      canClassify: false,
      field: null,
      rockName: 'Invalid Composition (Q–F Conflict)',
      boundaryDiagnostic: null,
      warnings,
    };
  }

  if (felsicSum <= 0) {
    return {
      inputMode,
      felsicSum,
      totalModalSum,
      validationStatus: 'empty',
      validationMessage: 'Felsic total (Q + A + P + F) is 0%. Enter positive modal percentages to compute QAPF coordinates.',
      coordinates: null,
      domainStatus,
      domainMessage,
      canClassify: false,
      field: null,
      rockName: domainStatus === 'ultramafic_excluded' ? 'Ultramafic Rock (Outside QAPF)' : 'No Felsic Data',
      boundaryDiagnostic: null,
      warnings,
    };
  }

  if (inputMode === 'raw' && (felsicSum > 100.05 || totalModalSum > 100.05)) {
    const excess = (totalModalSum - 100).toFixed(1);
    return {
      inputMode,
      felsicSum,
      totalModalSum,
      validationStatus: 'invalid_sum',
      validationMessage: `Physically impossible modal total: Q+A+P+F = ${felsicSum.toFixed(1)}% and Q+A+P+F+M' = ${totalModalSum.toFixed(1)}% (+${excess}% over 100%). Reduce inputs or click Normalize.`,
      coordinates: null,
      domainStatus,
      domainMessage,
      canClassify: false,
      field: null,
      rockName: 'Invalid Modal Total (> 100%)',
      boundaryDiagnostic: null,
      warnings,
    };
  }

  if (inputMode === 'normalized' && Math.abs(felsicSum - 100) > 0.2) {
    return {
      inputMode,
      felsicSum,
      totalModalSum,
      validationStatus: felsicSum > 100 ? 'invalid_sum' : 'incomplete',
      validationMessage: `Normalized QAPF mode requires Q + A + P + F = 100% (currently ${felsicSum.toFixed(1)}%). Click Normalize to rescale.`,
      coordinates: null,
      domainStatus,
      domainMessage,
      canClassify: false,
      field: null,
      rockName: 'Unnormalized QAPF Coordinates',
      boundaryDiagnostic: null,
      warnings,
    };
  }

  // Raw mode with total < 100% is scientifically valid (remainder = accessory/unaccounted phases)
  let validationStatus: ValidationStatus = 'valid';
  let validationMessage: string | null = null;
  if (inputMode === 'raw' && totalModalSum < 99.9) {
    validationStatus = 'incomplete';
    const rem = (100 - totalModalSum).toFixed(1);
    validationMessage = `Modal sum is ${totalModalSum.toFixed(1)}% (${rem}% accessory or unaccounted). Felsic minerals (Q+A+P+F = ${felsicSum.toFixed(1)}%) are re-normalized to 100% for QAPF plotting.`;
  }

  // Stage 3: Coordinate Normalization (ALWAYS computed for valid felsic input, even if M' >= 90%)
  const normQ = (Q / felsicSum) * 100;
  const normA = (A / felsicSum) * 100;
  const normP = (P / felsicSum) * 100;
  const normF = (F / felsicSum) * 100;
  const apSum = normA + normP;
  const pRatio = apSum > 1e-9 ? (normP / apSum) * 100 : null;
  const half: 'QAP' | 'APF' = normF > 0 ? 'APF' : 'QAP';

  const coordinates: NormalizedCoordinates = {
    half,
    normQ,
    normA,
    normP,
    normF,
    pRatio,
  };

  // Stage 4 Gate: Suppress QAPF field classification if M' >= 90%, while PRESERVING calculated coordinates
  if (domainStatus === 'ultramafic_excluded') {
    return {
      inputMode,
      felsicSum,
      totalModalSum,
      validationStatus,
      validationMessage,
      coordinates,
      domainStatus,
      domainMessage,
      canClassify: false,
      field: null,
      rockName: 'Ultramafic Rock (Outside QAPF Domain)',
      boundaryDiagnostic: null,
      warnings,
    };
  }

  // Stage 5: IUGS Field Classification
  let fieldId = '3b';
  const effP = pRatio ?? 50; // Only used when Q <= 60 or F <= 60; if Q > 60 or F > 60, pRatio is irrelevant

  if (half === 'QAP') {
    if (normQ > 90) fieldId = '1a';
    else if (normQ > 60) fieldId = '1b';
    else if (normQ >= 20) {
      if (effP <= 10) fieldId = '2';
      else if (effP <= 35) fieldId = '3a';
      else if (effP <= 65) fieldId = '3b';
      else if (effP <= 90) fieldId = '4';
      else fieldId = '5';
    } else if (normQ >= 5) {
      if (effP <= 10) fieldId = '6*';
      else if (effP <= 35) fieldId = '7*';
      else if (effP <= 65) fieldId = '8*';
      else if (effP <= 90) fieldId = '9*';
      else fieldId = '10*';
    } else {
      if (effP <= 10) fieldId = '6';
      else if (effP <= 35) fieldId = '7';
      else if (effP <= 65) fieldId = '8';
      else if (effP <= 90) fieldId = '9';
      else fieldId = '10';
    }
  } else {
    if (normF > 60) fieldId = '15';
    else if (normF >= 10) {
      if (effP <= 10) fieldId = '11';
      else if (effP <= 50) fieldId = '12';
      else if (effP <= 90) fieldId = '13';
      else fieldId = '14';
    } else {
      if (effP <= 10) fieldId = "6'";
      else if (effP <= 35) fieldId = "7'";
      else if (effP <= 65) fieldId = "8'";
      else if (effP <= 90) fieldId = "9'";
      else fieldId = "10'";
    }
  }

  // Stage 6: Explicit Boundary Proximity Diagnostic
  const nearBoundaries: string[] = [];
  if (half === 'QAP') {
    for (const b of [5, 20, 60, 90]) {
      const diff = Math.abs(normQ - b);
      if (diff <= 1.5) nearBoundaries.push(`Q = ${b}% (Δ ${diff.toFixed(1)}%)`);
    }
    if (normQ <= 60 && pRatio !== null) {
      for (const p of [10, 35, 65, 90]) {
        const diff = Math.abs(pRatio - p);
        if (diff <= 1.5) nearBoundaries.push(`P/(A+P) = ${p}% (Δ ${diff.toFixed(1)}%)`);
      }
    }
  } else {
    for (const b of [10, 60]) {
      const diff = Math.abs(normF - b);
      if (diff <= 1.5) nearBoundaries.push(`F = ${b}% (Δ ${diff.toFixed(1)}%)`);
    }
    const pBounds = normF >= 10 ? [10, 50, 90] : [10, 35, 65, 90];
    if (normF <= 60 && pRatio !== null) {
      for (const p of pBounds) {
        const diff = Math.abs(pRatio - p);
        if (diff <= 1.5) nearBoundaries.push(`P/(A+P) = ${p}% (Δ ${diff.toFixed(1)}%)`);
      }
    }
  }

  const boundaryDiagnostic: BoundaryDiagnostic | null =
    nearBoundaries.length > 0
      ? {
          summary: `Near ${nearBoundaries.join(' and ')}`,
          explanation:
            'Modal point-counting typically carries ±1–2% analytical uncertainty; small variations across this boundary will shift the assigned IUGS field.',
        }
      : null;

  const field = QAPF_FIELDS.find((f) => f.id === fieldId) || null;
  let rockName = field ? (rockMode === 'plutonic' ? field.plutonicName : field.volcanicName) : 'Unclassified';

  if (fieldId === '10' && rockMode === 'plutonic' && M < 10) {
    rockName = "Anorthosite (Field 10, M' < 10%)";
  } else if (fieldId === '5' && rockMode === 'plutonic' && M < 10) {
    warnings.push("M' < 10% in Field 5: Leucocratic sodic tonalite is termed Trondhjemite.");
  }

  return {
    inputMode,
    felsicSum,
    totalModalSum,
    validationStatus,
    validationMessage,
    coordinates,
    domainStatus,
    domainMessage,
    canClassify: true,
    field,
    rockName,
    boundaryDiagnostic,
    warnings,
  };
}
