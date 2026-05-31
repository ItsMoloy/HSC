import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { getSubject, type Chapter } from "@/lib/mock-data";
import { motion } from "framer-motion";
import { Lock, ChevronRight, Sparkles } from "lucide-react";

export const Route = createFileRoute("/subjects/$subject")({
  loader: ({ params }) => {
    const subject = getSubject(params.subject);
    if (!subject) throw notFound();
    return { subject };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.subject.name ?? "Subject"} · HSC Hack` },
      { name: "description", content: `High-yield chapters of ${loaderData?.subject.name} for HSC.` },
    ],
  }),
  component: SubjectPage,
  errorComponent: ({ error }) => <div className="p-8 text-center">Couldn't load: {error.message}</div>,
  notFoundComponent: () => <div className="p-8 text-center">Subject not found.</div>,
});

function SubjectPage() {
  const { subject } = Route.useLoaderData();
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3">
          <div className="text-4xl">{subject.emoji}</div>
          <div>
            <h1 className="text-2xl font-black tracking-tight">{subject.name}</h1>
            <p className="text-xs text-muted-foreground">{subject.bnName} · {subject.chapters.length} chapters</p>
          </div>
        </motion.div>

        <ul className="mt-6 space-y-2.5">
          {subject.chapters.map((c: Chapter, i: number) => {
            const locked = c.status === "locked";
            const coming = c.status === "coming-soon";
            const body = (
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-secondary text-xs font-bold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{c.name}</p>
                  <p className="text-[11px] text-muted-foreground">{c.bnName} · {c.weight}% weight</p>
                </div>
                {coming ? (
                  <span className="animate-pulse-soft rounded-full bg-yellow-400/15 px-2 py-0.5 text-[10px] font-bold text-yellow-300">
                    Coming Soon
                  </span>
                ) : locked ? (
                  <Lock className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                    <Sparkles className="h-3 w-3" /> Free
                  </span>
                )}
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            );
            const className = `block rounded-2xl glass p-3 transition ${
              coming ? "opacity-60" : "hover:glow-primary"
            }`;
            if (coming) return <li key={c.slug}><div className={className}>{body}</div></li>;
            return (
              <motion.li key={c.slug} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                <Link
                  to="/subjects/$subject/$chapter"
                  params={{ subject: subject.slug, chapter: c.slug }}
                  className={className}
                >
                  {body}
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}