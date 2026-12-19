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

  const targetName =
    mode === 'plutonic' ? question.target.plutonicName : question.target.volcanicName;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-widest text-[#A17AFF]">
          IUGS Rapid Drill
        </span>
        <span className="font-mono text-xs font-bold">
          Score: {score.correct}/{score.total}
          {score.total > 0 ? ` (${Math.round((score.correct / score.total) * 100)}%)` : ''}
        </span>
      </div>

      <div
        className={`rounded-xl border p-4 ${
          isDark ? 'border-[#352D4A] bg-[#211C35]/70' : 'border-[#E4DFF0] bg-[#F6F4EF]'
        }`}
      >
        <p className="text-xs font-mono uppercase tracking-wider text-[#48E2EF]">
          Identify Field #{question.target.number}
        </p>
        <p className="mt-2 text-sm leading-relaxed">
          Which {mode} rock occupies <strong>Q = {question.target.qRange}</strong>,{' '}
          <strong>F = {question.target.fRange}</strong>, and{' '}
          <strong>P/(A+P) = {question.target.pRatioRange}</strong>?
        </p>
      </div>

      <div className="space-y-2">
        {question.options.map((opt) => {
          const name = mode === 'plutonic' ? opt.plutonicName : opt.volcanicName;
          const isTarget = opt.id === question.target.id;
          const isChosen = selected === opt.id;
          let cls = isDark
            ? 'border-[#352D4A] bg-[#151322] hover:border-[#A17AFF]'
            : 'border-[#E4DFF0] bg-white hover:border-[#7146FF]';

          if (selected) {
            if (isTarget) cls = 'border-emerald-400 bg-emerald-500/20 text-emerald-300';
            else if (isChosen) cls = 'border-rose-400 bg-rose-500/20 text-rose-300';
          }

          return (
            <button
              key={opt.id}
              onClick={() => handleChoose(opt)}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition ${cls}`}
            >
              {name}
            </button>
          );
        })}
      </div>

      {selected && (
        <div
          className={`rounded-xl border p-3 text-xs ${
            isDark ? 'border-[#352D4A] bg-[#211C35]' : 'border-[#E4DFF0] bg-[#F6F4EF]'
          }`}
        >
          <p className="font-semibold text-[#48E2EF]">{targetName}</p>
          <p className="mt-1 opacity-85">{question.target.distinctions}</p>
          <button
            onClick={nextQuestion}
            className="mt-3 w-full rounded-full bg-gradient-to-r from-[#7146FF] to-[#2764F5] py-2 font-semibold text-white transition hover:opacity-95"
          >
            Next Question →
          </button>
        </div>
      )}
    </div>
  );
}
