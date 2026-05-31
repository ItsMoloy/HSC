import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Loader2 } from "lucide-react";

export function PaymentModal({ open, onClose, onSuccess }: { open: boolean; onClose: () => void; onSuccess?: () => void }) {
  const [trxId, setTrxId] = useState("");
  const [status, setStatus] = useState<"idle" | "verifying" | "success" | "error">("idle");

  function verify() {
    if (trxId.trim().length < 6) {
      setStatus("error");
      return;
    }
    setStatus("verifying");
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => {
        onSuccess?.();
        onClose();
        setStatus("idle");
        setTrxId("");
      }, 1200);
    }, 1500);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 grid place-items-center bg-background/80 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm overflow-hidden rounded-2xl glass p-6"
          >
            <button onClick={onClose} className="absolute right-3 top-3 text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-pink-500 font-black text-white">b</div>
              <div>
                <h3 className="font-bold">Unlock with bKash</h3>
                <p className="text-xs text-muted-foreground">Lifetime access · ৳149</p>
              </div>
            </div>
            <div className="mt-4 rounded-lg border border-white/10 bg-secondary/40 p-3 text-xs">
              <p className="text-muted-foreground">Send Money to</p>
              <p className="font-mono text-base font-bold tracking-wider">01XXX-XXXXXX</p>
            </div>
            <label className="mt-4 block text-xs text-muted-foreground">Transaction ID</label>
            <input
              value={trxId}
              onChange={(e) => setTrxId(e.target.value)}
              placeholder="e.g. 9A7BCD2E1F"
              className="mt-1 w-full rounded-lg border border-white/10 bg-input/50 px-3 py-2 text-sm outline-none focus:border-primary"
            />
            {status === "error" && <p className="mt-1 text-xs text-destructive">Enter a valid Transaction ID.</p>}
            <button
              onClick={verify}
              disabled={status === "verifying" || status === "success"}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-hero-gradient py-2.5 text-sm font-semibold text-background disabled:opacity-60"
            >
              {status === "verifying" && <Loader2 className="h-4 w-4 animate-spin" />}
              {status === "success" && <CheckCircle2 className="h-4 w-4" />}
              {status === "idle" || status === "error" ? "Verify & Unlock" : status === "verifying" ? "Verifying..." : "Unlocked!"}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}