import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { getChapter, defaultChapterContent } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { ArrowLeft, Lock } from "lucide-react";
import { useState } from "react";
import { TopicAnalytics } from "@/components/site/TopicAnalytics";
import { CQList } from "@/components/site/CQList";
import { MCQQuiz } from "@/components/site/MCQQuiz";
import { ShareButton } from "@/components/site/ShareButton";
import { PaymentModal } from "@/components/site/PaymentModal";

export const Route = createFileRoute("/subjects/$subject/$chapter")({
  loader: ({ params }) => {
    const { subject, chapter } = getChapter(params.subject, params.chapter);
    if (!subject || !chapter) throw notFound();
    return { subject, chapter };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.chapter.name ?? "Chapter"} · ${loaderData?.subject.name ?? ""} · HSC Hack` },
      { name: "description", content: `High-yield analytics, CQs and MCQs for ${loaderData?.chapter.name}.` },
    ],
  }),
  component: ChapterHub,
  errorComponent: ({ error }) => <div className="p-8 text-center">Couldn't load: {error.message}</div>,
  notFoundComponent: () => <div className="p-8 text-center">Chapter not found.</div>,
});

type Tab = "analytics" | "cq" | "mcq";

const tabs: { id: Tab; label: string; emoji: string }[] = [
  { id: "analytics", label: "Analytics", emoji: "📊" },
  { id: "cq", label: "Must-Solve CQ", emoji: "✍️" },
  { id: "mcq", label: "MCQ", emoji: "⚡" },
];

function ChapterHub() {
  const { subject, chapter } = Route.useLoaderData();
  const [tab, setTab] = useState<Tab>("analytics");
  const [payOpen, setPayOpen] = useState(false);
  const [unlocked, setUnlocked] = useState(chapter.status === "free");
  const content = defaultChapterContent;

  if (!unlocked) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <main className="mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-hero-gradient glow-primary">
            <Lock className="h-7 w-7 text-background" />
          </div>
          <h1 className="mt-5 text-2xl font-black">{chapter.name} is locked</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Unlock all chapters of every subject for a one-time payment of <span className="font-bold text-foreground">৳149</span>.
          </p>
          <button
            onClick={() => setPayOpen(true)}
            className="mt-6 rounded-full bg-hero-gradient px-6 py-3 text-sm font-bold text-background glow-primary"
          >
            Unlock with bKash
          </button>
          <Link
            to="/subjects/$subject"
            params={{ subject: subject.slug }}
            className="mt-3 text-xs text-muted-foreground hover:text-foreground"
          >
            ← Back to {subject.name}
          </Link>
        </main>
        <PaymentModal open={payOpen} onClose={() => setPayOpen(false)} onSuccess={() => setUnlocked(true)} />
      </div>
    );
  }

  const summary = `Topic Analytics, 3 must-solve CQs and 20 high-yield MCQs for ${chapter.name} (${subject.name}). Chapter weight: ${chapter.weight}% in last 5 years.`;

  return (
    <div className="min-h-screen pb-16">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-6">
        <Link
          to="/subjects/$subject"
          params={{ subject: subject.slug }}
          className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-3 w-3" /> {subject.name}
        </Link>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-3 flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black tracking-tight sm:text-3xl">{chapter.name}</h1>
            <p className="text-xs text-muted-foreground">{chapter.bnName} · {chapter.weight}% weight in board</p>
          </div>
          <ShareButton title={`${chapter.name} — HSC Hack`} summary={summary} />
        </motion.div>

        {/* Tabs */}
        <div className="sticky top-14 z-30 -mx-4 mt-5 bg-background/80 px-4 pb-3 pt-2 backdrop-blur">
          <div className="flex gap-1 rounded-full border border-white/10 bg-secondary/50 p-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`relative flex-1 rounded-full px-3 py-2 text-xs font-semibold transition ${
                  tab === t.id ? "text-background" : "text-muted-foreground"
                }`}
              >
                {tab === t.id && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 rounded-full bg-hero-gradient"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative">
                  <span className="mr-1">{t.emoji}</span>
                  {t.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <section className="mt-5">
          {tab === "analytics" && <TopicAnalytics topics={content.topics} />}
          {tab === "cq" && <CQList cqs={content.cqs} />}
          {tab === "mcq" && <MCQQuiz mcqs={content.mcqs} />}
        </section>
      </main>
    </div>
  );
}