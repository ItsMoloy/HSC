import { motion } from "framer-motion";
import { BookOpen, CheckCircle, XCircle } from "lucide-react";

export function CQTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <div className="rounded-2xl glass p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <span className="text-sm font-semibold">Creative Questions</span>
          </div>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">
            Coming Soon
          </span>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Practice creative questions with detailed explanations and step-by-step solutions.
        </p>
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 rounded-lg bg-secondary/50 p-3">
            <CheckCircle className="h-4 w-4 text-emerald-400" />
            <span className="text-xs">Board-style creative questions</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-secondary/50 p-3">
            <CheckCircle className="h-4 w-4 text-emerald-400" />
            <span className="text-xs">Detailed marking scheme</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-secondary/50 p-3">
            <XCircle className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">AI-powered feedback (beta)</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
