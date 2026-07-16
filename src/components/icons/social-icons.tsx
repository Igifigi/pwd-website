// lucide-react no longer ships brand/logo icons (trademark policy), so social
// links render as small lettered badges instead of platform logos.
const LABELS: Record<string, string> = {
  facebook: "f",
  instagram: "IG",
  linkedin: "in",
  twitter: "X",
};

export function SocialIcon({ id, className }: { id: string; className?: string }) {
  const label = LABELS[id] ?? "•";

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text
        x="12"
        y="12.5"
        textAnchor="middle"
        dominantBaseline="central"
        fill="currentColor"
        fontSize="9"
        fontWeight="700"
      >
        {label}
      </text>
    </svg>
  );
}
