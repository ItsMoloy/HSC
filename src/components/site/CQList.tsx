import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Flame } from "lucide-react";
import type { CQ } from "@/lib/mock-data";
import { MixedMath } from "./Math";

function CQCard({ cq, index }: { cq: CQ; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="overflow-hidden rounded-2xl glass"
    >
      <header className="flex items-center justify-between border-b border-white/5 p-4">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-hero-gradient text-xs font-bold text-background">
            {index + 1}
          </span>
          <span className="text-xs uppercase tracking-wider text-muted-foreground">Must-Solve CQ</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2 py-0.5 text-[10px] font-semibold text-rose-300">
          <Flame className="h-3 w-3" /> Hot
        </span>
      </header>
      <div className="p-4">
        <p className="text-sm leading-relaxed">
          <span className="font-semibold">দৃশ্যকল্প: </span>
          <MixedMath text={cq.scenario} />
        </p>
        <ol className="mt-3 space-y-1.5 text-sm">
          {cq.questions.map((q) => (
            <li key={q.label} className="flex gap-2">
              <span className="font-bold text-primary">{q.label}.</span>
              <span className="flex-1">
                <MixedMath text={q.q} />
                <span className="ml-2 text-xs text-muted-foreground">[{q.marks}]</span>
              </span>
            </li>
          ))}
        </ol>

        <button
          onClick={() => setOpen((v) => !v)}
          className="mt-4 inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold hover:bg-secondary/80"
        >
          <motion.span animate={{ rotate: open ? 180 : 0 }}>
            <ChevronDown className="h-3.5 w-3.5" />
          </motion.span>
          {open ? "Hide Solution" : "Show Solution"}
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="mt-4 space-y-3 rounded-xl border border-white/10 bg-background/40 p-4 text-sm">
                {cq.solution.map((s) => (
                  <div key={s.label}>
                    <p className="font-bold text-primary">সমাধান ({s.label})</p>
                    {s.steps.map((step, i) => (
                      <p key={i} className="mt-1 leading-relaxed">
                        <MixedMath text={step} />
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

export function CQList({ cqs }: { cqs: CQ[] }) {
  return (
    <div className="space-y-4">
      {cqs.slice(0, 3).map((cq, i) => (
        <CQCard key={cq.id} cq={cq} index={i} />
      ))}
    </div>
  );
}