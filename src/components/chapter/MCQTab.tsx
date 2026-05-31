import { motion } from "framer-motion";
import { CheckCircle2, XCircle, Zap } from "lucide-react";
import { useState } from "react";

export function MCQTab() {
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);

  const handleSelect = (index: number) => {
    if (answered) return;
    setSelected(index);
    setAnswered(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <div className="rounded-2xl glass p-5">
        <div className="mb-4 flex items-center gap-2">
          <Zap className="h-5 w-5 text-primary" />
          <span className="text-sm font-semibold">Multiple Choice Questions</span>
        </div>
        
        <div className="mb-4 rounded-xl bg-secondary/50 p-4">
          <p className="text-sm font-medium">
            What is the SI unit of electric current?
          </p>
        </div>

        <div className="space-y-2">
          {[
            "Volt",
            "Ampere",
            "Ohm",
            "Watt"
          ].map((option, index) => {
            const isCorrect = index === 1;
            const isSelected = selected === index;
            
            return (
              <button
                key={index}
                onClick={() => handleSelect(index)}
                disabled={answered}
                className={`w-full rounded-xl border p-3 text-left text-sm transition-all ${
                  answered
                    ? isCorrect
                      ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-300"
                      : isSelected
                      ? "border-red-500/50 bg-red-500/10 text-red-300"
                      : "border-border bg-secondary/30 text-muted-foreground"
                    : "border-border bg-secondary/30 text-foreground hover:border-primary/50 hover:bg-secondary/50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-background text-xs font-bold">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{option}</span>
                  {answered && isCorrect && (
                    <CheckCircle2 className="ml-auto h-4 w-4 text-emerald-400" />
                  )}
                  {answered && isSelected && !isCorrect && (
                    <XCircle className="ml-auto h-4 w-4 text-red-400" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {answered && selected === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 rounded-xl bg-emerald-500/10 p-3"
          >
            <p className="text-xs font-semibold text-emerald-300">Correct! 🎉</p>
            <p className="mt-1 text-[10px] text-muted-foreground">
              Ampere (A) is the SI unit of electric current, named after André-Marie Ampère.
            </p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
