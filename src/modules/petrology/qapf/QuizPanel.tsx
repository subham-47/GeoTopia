import React, { useMemo, useState } from 'react';
import { QAPF_FIELDS, QapfField, RockMode } from './dataset';

interface QuizPanelProps {
  mode: RockMode;
  theme: 'dark' | 'paper';
  onHighlightField: (fieldId: string | null) => void;
}

export default function QuizPanel({ mode, theme, onHighlightField }: QuizPanelProps) {
  const isDark = theme === 'dark';
  const [seed, setSeed] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const question = useMemo(() => {
    const idx = Math.floor(Math.random() * QAPF_FIELDS.length);
    const target = QAPF_FIELDS[idx];
    const distractors = QAPF_FIELDS.filter((f) => f.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [target, ...distractors].sort(() => Math.random() - 0.5);
    return { target, options };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seed]);

  const handleChoose = (opt: QapfField) => {
    if (selected) return;
    setSelected(opt.id);
    onHighlightField(question.target.id);
    setScore((s) => ({
      correct: s.correct + (opt.id === question.target.id ? 1 : 0),
      total: s.total + 1,
    }));
  };

  const nextQuestion = () => {
    setSelected(null);
    onHighlightField(null);
    setSeed((s) => s + 1);
  };

  const divider = isDark ? 'border-[#1E3F60]' : 'border-[#E2E8F0]';
  const goldText = isDark ? 'text-[#E6C675]' : 'text-[#B58114]';
  const blueText = isDark ? 'text-[#60A5FA]' : 'text-[#134686]';
  const targetName =
    mode === 'plutonic' ? question.target.plutonicName : question.target.volcanicName;

  return (
    <div className="space-y-4">
      <div className={`flex items-center justify-between border-b pb-3 ${divider}`}>
        <span className={`font-mono text-[11px] font-semibold uppercase tracking-widest ${goldText}`}>
          IUGS Field Drill
        </span>
        <span className="font-mono text-xs font-semibold tabular-nums">
          {score.correct} / {score.total}
          {score.total > 0 ? ` (${Math.round((score.correct / score.total) * 100)}%)` : ''}
        </span>
      </div>

      <div>
        <p className="font-mono text-xs opacity-65">Field #{question.target.number}</p>
        <p className="mt-1.5 text-sm leading-relaxed">
          Identify the {mode} rock occupying{' '}
          <strong className="font-mono">Q = {question.target.qRange}</strong>,{' '}
          <strong className="font-mono">F = {question.target.fRange}</strong>, and{' '}
          <strong className="font-mono">P/(A+P) = {question.target.pRatioRange}</strong>:
        </p>
      </div>

      <div className="space-y-2">
        {question.options.map((opt) => {
          const name = mode === 'plutonic' ? opt.plutonicName : opt.volcanicName;
          const isTarget = opt.id === question.target.id;
          const isChosen = selected === opt.id;
          let cls = isDark
            ? 'border-[#1E3F60] bg-[#071A2B] hover:border-[#E6C675]'
            : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#134686]';

          if (selected) {
            if (isTarget) cls = 'border-emerald-500/70 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400';
            else if (isChosen) cls = 'border-rose-500/70 bg-rose-500/15 text-rose-600 dark:text-rose-400';
          }

          return (
            <button
              key={opt.id}
              onClick={() => handleChoose(opt)}
              className={`w-full rounded-lg border px-3.5 py-2.5 text-left text-sm font-medium transition ${cls}`}
            >
              {name}
            </button>
          );
        })}
      </div>

      {selected && (
        <div className={`border-t pt-4 ${divider}`}>
          <p className={`text-sm font-semibold ${blueText}`}>{targetName}</p>
          <p className="mt-1 text-xs leading-relaxed opacity-80">{question.target.distinctions}</p>
          <button
            onClick={nextQuestion}
            className={`mt-3 w-full rounded-lg py-2 text-xs font-semibold transition ${
              isDark
                ? 'bg-[#E6C675] text-[#071A2B] hover:bg-[#D4B35E]'
                : 'bg-[#0B2545] text-white hover:bg-[#134686]'
            }`}
          >
            Next Question →
          </button>
        </div>
      )}
    </div>
  );
}
