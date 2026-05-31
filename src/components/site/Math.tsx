import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";

/**
 * Renders a string that may contain inline LaTeX delimited by $...$.
 * Falls back to plain text outside delimiters.
 */
export function MixedMath({ text }: { text: string }) {
  const parts = text.split(/(\$[^$]+\$)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
          return <InlineMath key={i} math={part.slice(1, -1)} />;
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

export { InlineMath, BlockMath };