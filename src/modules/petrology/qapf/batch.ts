import { classifyQapf, ClassificationResult } from './math';
import { RockMode } from './dataset';

export interface BatchRow {
  rowNumber: number;
  sampleId: string;
  Q: number;
  A: number;
  P: number;
  F: number;
  M: number;
  result: ClassificationResult;
}

export interface BatchError {
  rowNumber: number;
  raw: string;
  message: string;
}

export interface BatchParseOutput {
  rows: BatchRow[];
  errors: BatchError[];
}

function parseStrictNumber(raw: string | undefined, fieldName: string): { value: number; error?: string } {
  if (raw === undefined || raw.trim() === '') return { value: 0 };
  const trimmed = raw.trim();
  const num = Number(trimmed);
  if (!Number.isFinite(num)) {
    return { value: 0, error: `Invalid numeric value "${trimmed}" for ${fieldName}` };
  }
  if (num < 0 || num > 100) {
    return { value: 0, error: `${fieldName} (${num}) must be between 0 and 100` };
  }
  return { value: num };
}

export function parseBatchCsv(text: string, mode: RockMode): BatchParseOutput {
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  const rows: BatchRow[] = [];
  const errors: BatchError[] = [];
  const seenIds = new Set<string>();

  if (lines.length === 0) return { rows, errors };

  const delimiter = lines[0].includes('\t') ? '\t' : ',';
  const firstCols = lines[0].split(delimiter).map((c) => c.trim().toLowerCase());
  const hasHeader = firstCols.some((c) => ['sample', 'id', 'name', 'q', 'quartz'].includes(c));
  const startIdx = hasHeader ? 1 : 0;

  for (let i = startIdx; i < lines.length; i++) {
    const rawLine = lines[i];
    const rowNumber = i + 1;
    const cols = rawLine.split(delimiter).map((c) => c.trim());

    if (cols.length < 4) {
      errors.push({
        rowNumber,
        raw: rawLine,
        message: 'Expected at least 4 columns: Sample, Q, A, P [, F, M]',
      });
      continue;
    }

    const sampleId = cols[0] || `Sample-${rowNumber}`;
    if (seenIds.has(sampleId)) {
      errors.push({ rowNumber, raw: rawLine, message: `Duplicate Sample ID "${sampleId}"` });
    }
    seenIds.add(sampleId);

    const pQ = parseStrictNumber(cols[1], 'Q');
    const pA = parseStrictNumber(cols[2], 'A');
    const pP = parseStrictNumber(cols[3], 'P');
    const pF = parseStrictNumber(cols[4], 'F');
    const pM = parseStrictNumber(cols[5], 'M');

    const colErr = pQ.error || pA.error || pP.error || pF.error || pM.error;
    if (colErr) {
      errors.push({ rowNumber, raw: rawLine, message: colErr });
      continue;
    }

    const result = classifyQapf(
      { Q: pQ.value, A: pA.value, P: pP.value, F: pF.value, M: pM.value },
      mode,
      'raw'
    );

    if (result.validationStatus === 'invalid_sum' || result.validationStatus === 'qf_conflict') {
      errors.push({ rowNumber, raw: rawLine, message: result.validationMessage || 'Invalid modal composition' });
      continue;
    }

    rows.push({
      rowNumber,
      sampleId,
      Q: pQ.value,
      A: pA.value,
      P: pP.value,
      F: pF.value,
      M: pM.value,
      result,
    });
  }

  return { rows, errors };
}

export function exportBatchToCsv(rows: BatchRow[]): void {
  const header = ['Sample', 'Q_raw', 'A_raw', 'P_raw', 'F_raw', 'M_index', 'Q_norm', 'A_norm', 'P_norm', 'F_norm', 'P_Ratio', 'Field', 'Rock_Name', 'Domain'];
  const escapeCsv = (val: string | number) => {
    const str = String(val);
    return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
  };
  const body = rows.map((r) => [
    r.sampleId,
    r.Q,
    r.A,
    r.P,
    r.F,
    r.M,
    r.result.coordinates ? r.result.coordinates.normQ.toFixed(1) : '-',
    r.result.coordinates ? r.result.coordinates.normA.toFixed(1) : '-',
    r.result.coordinates ? r.result.coordinates.normP.toFixed(1) : '-',
    r.result.coordinates ? r.result.coordinates.normF.toFixed(1) : '-',
    r.result.coordinates?.pRatio !== null && r.result.coordinates?.pRatio !== undefined
      ? r.result.coordinates.pRatio.toFixed(1)
      : '-',
    r.result.field?.number ?? '-',
    r.result.rockName,
    r.result.domainStatus,
  ].map(escapeCsv).join(','));

  const csvContent = [header.join(','), ...body].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `geotopia-qapf-batch-${Date.now()}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
