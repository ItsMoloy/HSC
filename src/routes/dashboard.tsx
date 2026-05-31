import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { SubjectCard } from "@/components/site/SubjectCard";
import { subjects } from "@/lib/mock-data";
import { motion } from "framer-motion";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard · HSC Hack" },
      { name: "description", content: "Pick your subject and start hacking high-yield HSC topics." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Welcome back 👋</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
            Pick a subject to <span className="text-gradient">hack</span>
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            HSC 2026 · only the topics that actually come in board.
          </p>
        </motion.div>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {subjects.map((s, i) => (
            <SubjectCard key={s.slug} subject={s} index={i} />
          ))}
        </section>

        <section className="mt-10 rounded-2xl glass p-5">
          <h2 className="text-sm font-semibold">🔥 Streak</h2>
          <p className="mt-1 text-xs text-muted-foreground">Solve at least 5 MCQs every day to keep the streak alive.</p>
          <div className="mt-3 flex gap-1.5">
            {Array.from({ length: 14 }).map((_, i) => (
              <div
                key={i}
                className={`h-6 flex-1 rounded ${i < 9 ? "bg-hero-gradient" : "bg-secondary"}`}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}