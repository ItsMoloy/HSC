import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Zap, Target, Brain, Trophy, ArrowRight, Sparkles } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HSC Hack — TestPaper.ai · Study 80/20 for HSC Bangladesh" },
      { name: "description", content: "Crack HSC the smart way. High-yield MCQs, must-solve CQs and topic analytics — built for Bangladeshi students. Fast on 2G." },
      { property: "og:title", content: "HSC Hack — Study smart, score A+" },
      { property: "og:description", content: "80/20 prep for HSC Bangladesh — only the topics that actually come in board exams." },
    ],
  }),
  component: Landing,
});

const features = [
  { icon: Target, title: "Topic Analytics", desc: "Last 5 years' board weightage — know what's actually coming." },
  { icon: Brain, title: "Must-Solve CQs", desc: "Exactly 3 high-yield creative questions per chapter. Nothing wasted." },
  { icon: Zap, title: "20 Killer MCQs", desc: "Instant feedback + 1-line shortcut hack with every answer." },
  { icon: Trophy, title: "A+ Predictor", desc: "Live risk calculator tells you your grade zone in real time." },
];

function Landing() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-secondary/60 px-3 py-1 text-xs text-muted-foreground">
            <Sparkles className="h-3 w-3 text-primary" /> Made for HSC 2026 · Bangladesh
          </span>
          <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">
            Stop studying the <span className="line-through opacity-40">whole</span> book.
            <br />
            Hack the <span className="text-gradient">20% that scores 80%</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            HSC Hack distills 10 years of board questions into 3 must-solve CQs, 20 killer MCQs,
            and a live A+ predictor — for every chapter. No videos. No bloat. Just marks.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/dashboard"
              className="group inline-flex items-center gap-2 rounded-full bg-hero-gradient px-5 py-3 text-sm font-bold text-background glow-primary"
            >
              Start Hacking — Free <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
            <a href="#features" className="rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-muted-foreground hover:text-foreground">
              How it works
            </a>
          </div>
          <div className="mt-6 flex items-center justify-center gap-6 text-xs text-muted-foreground">
            <span>⚡ Loads on 2G</span>
            <span>📱 Mobile-first</span>
            <span>💸 ৳149 lifetime</span>
          </div>
        </motion.div>

        {/* glowing orbs */}
        <div className="pointer-events-none absolute left-1/2 top-32 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/30 blur-3xl" />
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-4 pb-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl glass p-5"
            >
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-hero-gradient">
                <f.icon className="h-5 w-5 text-background" />
              </div>
              <h3 className="mt-4 font-bold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-24">
        <div className="overflow-hidden rounded-3xl glass p-8 sm:p-12">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-2xl font-black tracking-tight sm:text-4xl">
              Ready to <span className="text-gradient">flex an A+</span>?
            </h2>
            <p className="mt-3 max-w-md text-sm text-muted-foreground">
              First 3 chapters of every subject are free. Forever. No card needed.
            </p>
            <Link
              to="/dashboard"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-hero-gradient px-6 py-3 text-sm font-bold text-background glow-primary"
            >
              Open Dashboard <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} HSC Hack · TestPaper.ai — Built with ❤️ in Dhaka
      </footer>
    </div>
  );
}
