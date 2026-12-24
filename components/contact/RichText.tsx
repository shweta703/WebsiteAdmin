import type { TextPart } from "@/content/contact";

export function RichText({ parts, className = "text-lg text-deep" }: { parts: TextPart[]; className?: string }) {
  return (
    <p className={className}>
      {parts.map((part, i) =>
        part.strong ? (
          <strong key={`${i}-${part.text}`} className="font-bold text-teal">
            {part.text}
          </strong>
        ) : (
          <span key={`${i}-${part.text}`}>{part.text}</span>
        ),
      )}
    </p>
  );
}
