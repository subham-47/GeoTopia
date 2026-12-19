import { classifyQapf } from './math';

export function runQapfRegressionTests(): { passed: number; failed: number; details: string[] } {
  const details: string[] = [];
  let passed = 0;
  let failed = 0;

  const assert = (name: string, cond: boolean) => {
    if (cond) {
      passed++;
      details.push(`PASS: ${name}`);
    } else {
      failed++;
      details.push(`FAIL: ${name}`);
    }
  };

  // 1. Q+A+P+F+M = 100 (Valid total)
  const t1 = classifyQapf({ Q: 30, A: 20, P: 40, F: 0, M: 10 }, 'plutonic', 'raw');
  assert('Valid 100% modal total', t1.validationStatus === 'valid' && t1.canClassify);

  // 2. Q+A+P+F+M < 100 (Flagged incomplete, still normalizes felsics)
  const t2 = classifyQapf({ Q: 20, A: 20, P: 30, F: 0, M: 10 }, 'plutonic', 'raw');
  assert('Incomplete total flagged', t2.validationStatus === 'incomplete' && t2.canClassify);

  // 3. Q+A+P+F > 100 (242% physically impossible -> rejected)
  const t3 = classifyQapf({ Q: 0, A: 92, P: 88, F: 62, M: 90 }, 'plutonic', 'raw');
  assert('Exceeds 100% rejected', t3.validationStatus === 'invalid_sum' && !t3.canClassify && t3.coordinates === null);

  // 4. A+P = 0 (Prevent division by zero)
  const t4 = classifyQapf({ Q: 100, A: 0, P: 0, F: 0, M: 0 }, 'plutonic', 'raw');
  assert('A+P = 0 yields null pRatio', t4.coordinates?.pRatio === null && t4.field?.id === '1a');

  // 5. Q+A+P+F = 0 (Empty felsics -> no coordinates)
  const t5 = classifyQapf({ Q: 0, A: 0, P: 0, F: 0, M: 50 }, 'plutonic', 'raw');
  assert('Empty felsics returns null coordinates', t5.validationStatus === 'empty' && t5.coordinates === null);

  // 6. M' = 89.9% (Eligible)
  const t6 = classifyQapf({ Q: 3, A: 3, P: 4, F: 0, M: 89.9 }, 'plutonic', 'raw');
  assert("M' = 89.9% eligible", t6.domainStatus === 'qapf_eligible' && t6.canClassify);

  // 7. M' = 90.0% (Excluded, valid coordinates preserved!)
  const t7 = classifyQapf({ Q: 2, A: 3, P: 5, F: 0, M: 90.0 }, 'plutonic', 'raw');
  assert("M' = 90.0% excluded & coords preserved", t7.domainStatus === 'ultramafic_excluded' && !t7.canClassify && t7.coordinates !== null);

  // 8. M' = 90.1% (Excluded)
  const t8 = classifyQapf({ Q: 2, A: 3, P: 4.9, F: 0, M: 90.1 }, 'plutonic', 'raw');
  assert("M' = 90.1% excluded", t8.domainStatus === 'ultramafic_excluded' && !t8.canClassify);

  // 9. Q & F mutual exclusion
  const t9 = classifyQapf({ Q: 10, A: 40, P: 40, F: 10, M: 0 }, 'plutonic', 'raw');
  assert('Q-F conflict rejected', t9.validationStatus === 'qf_conflict' && !t9.canClassify);

  // 10. Normalized mode exact 100%
  const t10 = classifyQapf({ Q: 30, A: 35, P: 35, F: 0, M: 15 }, 'plutonic', 'normalized');
  assert('Normalized mode accepts 100%', t10.validationStatus === 'valid' && t10.canClassify);

  return { passed, failed, details };
}
