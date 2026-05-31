import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import type { Subject } from "@/lib/mock-data";

function ProgressRing({ value }: { value: number }) {
  const r = 18;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <svg width="48" height="48" className="-rotate-90">
      <circle cx="24" cy="24" r={r} stroke="oklch(1 0 0 / 12%)" strokeWidth="4" fill="none" />
      <circle
        cx="24"
        cy="24"
        r={r}
        stroke="url(#g)"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={offset}
      />
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.7 0.24 305)" />
          <stop offset="100%" stopColor="oklch(0.78 0.2 200)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function SubjectCard({ subject, index }: { subject: Subject; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
    >
      <Link
        to="/subjects/$subject"
        params={{ subject: subject.slug }}
        className="group relative block overflow-hidden rounded-2xl glass p-5 transition hover:glow-primary"
      >
        <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${subject.color} opacity-30 blur-2xl transition group-hover:opacity-60`} />
        <div className="relative flex items-start justify-between">
          <div>
            <div className="text-3xl">{subject.emoji}</div>
            <h3 className="mt-3 text-lg font-bold">{subject.name}</h3>
            <p className="text-xs text-muted-foreground">{subject.bnName}</p>
          </div>
          <div className="relative">
            <ProgressRing value={subject.progress} />
            <span className="absolute inset-0 grid place-items-center text-[10px] font-semibold">{subject.progress}%</span>
          </div>
        </div>
        <div className="relative mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>{subject.chapters.length} chapters</span>
          <span className="text-foreground/70 group-hover:text-foreground">Open →</span>
        </div>
      </Link>
    </motion.div>
  );
}