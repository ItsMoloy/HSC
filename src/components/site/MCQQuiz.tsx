import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, Lightbulb, RotateCcw } from "lucide-react";
import type { MCQ } from "@/lib/mock-data";
import { MixedMath } from "./Math";

export function MCQQuiz({ mcqs }: { mcqs: MCQ[] }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<Record<string, number>>({});
  const current = mcqs[idx];
  const userPick = picked[current.id];
  const answered = userPick !== undefined;
  const score = useMemo(
    () => mcqs.reduce((s, m) => s + (picked[m.id] === m.answer ? 1 : 0), 0),
    [picked, mcqs],
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-xs text-muted-foreground">
          Question <span className="font-bold text-foreground">{idx + 1}</span> / {mcqs.length}
        </div>
        <div className="rounded-full bg-hero-gradient px-3 py-1 text-xs font-bold text-background">
          Score: {score}/{mcqs.length}
        </div>
      </div>

      <div className="h-1 w-full overflow-hidden rounded-full bg-secondary">
        <motion.div
          className="h-full bg-hero-gradient"
          initial={false}
          animate={{ width: `${((idx + 1) / mcqs.length) * 100}%` }}
        />
      </div>

      <motion.div
        key={current.id}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="rounded-2xl glass p-4"
      >
        <p className="text-sm font-medium leading-relaxed">
          <MixedMath text={current.q} />
        </p>
        <div className="mt-4 grid gap-2">
          {current.options.map((opt, i) => {
            const isCorrect = i === current.answer;
            const isPicked = userPick === i;
            const showState = answered;
            return (
              <motion.button
                whileTap={{ scale: 0.98 }}
                key={i}
                disabled={answered}
                onClick={() => setPicked((p) => ({ ...p, [current.id]: i }))}
                className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition ${
                  showState && isCorrect
                    ? "border-emerald-400/60 bg-emerald-400/10 text-emerald-200"
                    : showState && isPicked
                    ? "border-rose-400/60 bg-rose-400/10 text-rose-200"
                    : "border-white/10 bg-secondary/40 hover:border-primary/40"
                }`}
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/10 text-xs font-bold">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="flex-1"><MixedMath text={opt} /></span>
                {showState && isCorrect && <Check className="h-4 w-4" />}
                {showState && isPicked && !isCorrect && <X className="h-4 w-4" />}
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {answered && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex items-start gap-2 rounded-xl border border-yellow-400/30 bg-yellow-400/10 p-3 text-xs text-yellow-100"
            >
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" />
              <span><span className="font-bold">Hack: </span>{current.hack}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="flex items-center justify-between gap-2">
        <button
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
          disabled={idx === 0}
          className="rounded-full bg-secondary px-4 py-2 text-sm disabled:opacity-40"
        >
          ← Prev
        </button>
        <button
          onClick={() => { setPicked({}); setIdx(0); }}
          className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-2 text-xs text-muted-foreground hover:text-foreground"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
        <button
          onClick={() => setIdx((i) => Math.min(mcqs.length - 1, i + 1))}
          disabled={idx === mcqs.length - 1}
          className="rounded-full bg-hero-gradient px-4 py-2 text-sm font-semibold text-background disabled:opacity-40"
        >
          Next →
        </button>
      </div>
    </div>
  );
}