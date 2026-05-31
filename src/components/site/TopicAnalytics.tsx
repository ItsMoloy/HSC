import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { TopicWeight } from "@/lib/mock-data";
import { ShieldAlert, ShieldCheck, Trophy } from "lucide-react";

export function TopicAnalytics({ topics }: { topics: TopicWeight[] }) {
  const chartData = topics.map((t) => ({ name: t.topic.split(" ")[0], weight: t.weight }));
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const coveredWeight = useMemo(
    () => topics.filter((t) => checked[t.topic]).reduce((sum, t) => sum + t.weight, 0),
    [checked, topics],
  );

  const zone =
    coveredWeight >= 75 ? { label: "Confirmed A+", icon: Trophy, color: "from-emerald-400 to-teal-400", text: "text-emerald-300" } :
    coveredWeight >= 50 ? { label: "Safe A Grade", icon: ShieldCheck, color: "from-yellow-400 to-orange-400", text: "text-yellow-300" } :
    { label: "Fail Risk Zone", icon: ShieldAlert, color: "from-rose-500 to-red-500", text: "text-rose-300" };

  const ZoneIcon = zone.icon;

  return (
    <div className="space-y-5">
      <section className="rounded-2xl glass p-4">
        <h3 className="text-sm font-semibold text-muted-foreground">Last 5 years board weightage</h3>
        <div className="mt-3 h-52 w-full">
          <ResponsiveContainer>
            <BarChart data={chartData} margin={{ top: 6, right: 6, left: -22, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 8%)" />
              <XAxis dataKey="name" stroke="oklch(0.7 0.03 280)" fontSize={10} />
              <YAxis stroke="oklch(0.7 0.03 280)" fontSize={10} />
              <Tooltip
                cursor={{ fill: "oklch(1 0 0 / 5%)" }}
                contentStyle={{
                  background: "oklch(0.18 0.025 280)",
                  border: "1px solid oklch(1 0 0 / 10%)",
                  borderRadius: 12,
                  fontSize: 12,
                }}
              />
              <Bar dataKey="weight" radius={[8, 8, 0, 0]} fill="url(#barg)" />
              <defs>
                <linearGradient id="barg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.78 0.2 200)" />
                  <stop offset="100%" stopColor="oklch(0.7 0.24 305)" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="rounded-2xl glass p-4">
        <h3 className="text-sm font-semibold">🎯 Risk Calculator</h3>
        <p className="mt-1 text-xs text-muted-foreground">Tick the topics you've already mastered.</p>
        <ul className="mt-3 divide-y divide-white/5">
          {topics.map((t) => (
            <li key={t.topic} className="flex items-center justify-between py-2.5">
              <label className="flex flex-1 cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={!!checked[t.topic]}
                  onChange={(e) => setChecked((p) => ({ ...p, [t.topic]: e.target.checked }))}
                  className="h-4 w-4 accent-primary"
                />
                <div>
                  <p className="text-sm font-medium">{t.topic}</p>
                  <p className="text-[11px] text-muted-foreground">{t.bn}</p>
                </div>
              </label>
              <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold">{t.weight}%</span>
            </li>
          ))}
        </ul>

        <motion.div
          layout
          className={`mt-5 overflow-hidden rounded-xl bg-gradient-to-br ${zone.color} p-[1px]`}
        >
          <div className="rounded-[11px] bg-background/80 p-4 backdrop-blur">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ZoneIcon className={`h-5 w-5 ${zone.text}`} />
                <span className="text-sm font-semibold">{zone.label}</span>
              </div>
              <span className="text-2xl font-black tabular-nums">{coveredWeight}%</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className={`h-full bg-gradient-to-r ${zone.color}`}
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(coveredWeight, 100)}%` }}
                transition={{ type: "spring", stiffness: 90, damping: 20 }}
              />
            </div>
            <p className="mt-2 text-[11px] text-muted-foreground">
              Pass/A+ Predictor: <span className="font-bold text-foreground">{Math.min(coveredWeight + 10, 100)}/100</span>
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}