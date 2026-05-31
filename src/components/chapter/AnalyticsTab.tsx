import { motion } from "framer-motion";
import { TrendingUp, Target, Clock, Award } from "lucide-react";

export function AnalyticsTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl glass p-4">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            <span className="text-xs font-semibold text-muted-foreground">Accuracy</span>
          </div>
          <p className="mt-2 text-2xl font-black">78%</p>
          <p className="mt-1 text-[10px] text-muted-foreground">+5% from last week</p>
        </div>
        <div className="rounded-2xl glass p-4">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            <span className="text-xs font-semibold text-muted-foreground">Avg Time</span>
          </div>
          <p className="mt-2 text-2xl font-black">45s</p>
          <p className="mt-1 text-[10px] text-muted-foreground">Per question</p>
        </div>
        <div className="rounded-2xl glass p-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            <span className="text-xs font-semibold text-muted-foreground">Streak</span>
          </div>
          <p className="mt-2 text-2xl font-black">9 days</p>
          <p className="mt-1 text-[10px] text-muted-foreground">Keep it up! 🔥</p>
        </div>
        <div className="rounded-2xl glass p-4">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            <span className="text-xs font-semibold text-muted-foreground">Rank</span>
          </div>
          <p className="mt-2 text-2xl font-black">#127</p>
          <p className="mt-1 text-[10px] text-muted-foreground">Top 5% in Bangladesh</p>
        </div>
      </div>
    </motion.div>
  );
}
