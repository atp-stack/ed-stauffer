import { cn } from "@/lib/cn";

interface GhostLightProps {
  /** Rendered height in pixels. */
  size?: number;
  /** Gentle flicker; disabled automatically under prefers-reduced-motion. */
  flicker?: boolean;
  className?: string;
}

/** The ghost light: a single bare bulb on a stand, left burning on a dark
 *  stage. The site's recurring motif (footer, 404, loader, About Ed closer). */
export function GhostLight({ size = 96, flicker = true, className }: GhostLightProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("relative inline-block", className)}
      style={{ height: size, width: size * 0.5 }}
    >
      <span
        className={cn(
          "absolute left-1/2 top-[14%] h-[70%] w-[220%] -translate-x-1/2 -translate-y-1/2 rounded-full",
          flicker && "animate-flicker",
        )}
        style={{
          background:
            "radial-gradient(circle, rgb(var(--gold-soft) / 0.42) 0%, rgb(var(--gold) / 0.14) 32%, transparent 68%)",
        }}
      />
      <svg viewBox="0 0 60 120" className="relative h-full w-full" fill="none">
        {/* stand */}
        <path d="M30 34v78M16 114h28M22 114l8-10 8 10" stroke="rgb(var(--ash))" strokeWidth="1.5" strokeLinecap="round" />
        {/* socket */}
        <rect x="26" y="27" width="8" height="8" rx="1" fill="rgb(var(--smoke))" stroke="rgb(var(--ash))" strokeWidth="1" />
        {/* cage */}
        <path d="M21 26c-5-7-4-19 9-22 13 3 14 15 9 22" stroke="rgb(var(--ash))" strokeWidth="1" strokeLinecap="round" />
        {/* bulb */}
        <circle cx="30" cy="16" r="7.5" fill="rgb(var(--gold-soft))" className={flicker ? "animate-flicker" : undefined} />
        <circle cx="30" cy="16" r="3.5" fill="#FFF6DC" />
      </svg>
    </span>
  );
}
