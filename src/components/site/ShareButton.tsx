import { Share2, Check } from "lucide-react";
import { useState } from "react";

export function ShareButton({ title, summary }: { title: string; summary: string }) {
  const [copied, setCopied] = useState(false);
  const text = `📚 ${title} — HSC Hack\n\n${summary}\n\nStudy smart with TestPaper.ai 🚀`;
  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title, text });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }
  return (
    <button
      onClick={share}
      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-secondary/60 px-3 py-1.5 text-xs font-medium hover:bg-secondary"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Share2 className="h-3.5 w-3.5" />}
      {copied ? "Copied" : "Share"}
    </button>
  );
}