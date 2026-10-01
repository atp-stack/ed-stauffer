import { cn } from "@/lib/cn";

interface ParcelCoverProps {
  /** Accessible description, e.g. "My Ex by Ed Stauffer — cover to be revealed". */
  label: string;
  className?: string;
}

const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

const ease = "transition-transform duration-700 ease-stage motion-reduce:transition-none";

/** The forthcoming title: a book wrapped in brown paper, tied with twine and
 *  closed with a wax seal. Inside any `.group`, hover or focus loosens the
 *  twine slightly and warms the seal. */
export function ParcelCover({ label, className }: ParcelCoverProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn("relative aspect-[5/8] w-full overflow-hidden rounded-[3px] shadow-cover", className)}
      style={{ background: "linear-gradient(140deg, #B79C74 0%, #A38A63 38%, #8C7552 72%, #76623F 100%)" }}
    >
      {/* paper fibre and fold shading */}
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.22] mix-blend-multiply" style={{ backgroundImage: NOISE }} />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgb(0 0 0 / 0.28) 0%, transparent 9%, transparent 90%, rgb(0 0 0 / 0.32) 100%), linear-gradient(180deg, rgb(255 255 255 / 0.14) 0%, transparent 12%, transparent 86%, rgb(0 0 0 / 0.3) 100%)",
        }}
      />

      {/* twine */}
      <svg aria-hidden="true" viewBox="0 0 100 160" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none" strokeLinecap="round">
        <g className={cn(ease, "origin-[68%_62%] group-hover:translate-y-[1.5%] group-hover:rotate-[-1.2deg] group-focus-within:translate-y-[1.5%] group-focus-within:rotate-[-1.2deg]")}>
          <path d="M0 98.4 Q50 100.2 100 98" stroke="#5E4B2E" strokeWidth="1.5" />
          <path d="M0 98 Q50 99.8 100 97.6" stroke="#D2BC92" strokeWidth="0.6" />
          <path d="M0 101 Q50 102.8 100 100.6" stroke="#5E4B2E" strokeWidth="1.5" />
          <path d="M0 100.6 Q50 102.4 100 100.2" stroke="#D2BC92" strokeWidth="0.6" />
        </g>
        <g className={cn(ease, "origin-[68%_62%] group-hover:rotate-[1.4deg] group-focus-within:rotate-[1.4deg]")}>
          <path d="M67.2 0 Q68.6 50 67.6 99" stroke="#5E4B2E" strokeWidth="1.5" />
          <path d="M66.8 0 Q68.2 50 67.2 99" stroke="#D2BC92" strokeWidth="0.6" />
          <path d="M69.8 0 Q71 50 70 99" stroke="#5E4B2E" strokeWidth="1.5" />
          <path d="M69.4 0 Q70.6 50 69.6 99" stroke="#D2BC92" strokeWidth="0.6" />
        </g>
        {/* loose ends below the seal */}
        <g className={cn(ease, "origin-[68%_62%] group-hover:rotate-[5deg] group-focus-within:rotate-[5deg]")}>
          <path d="M67 104 Q63 122 60.5 138" stroke="#5E4B2E" strokeWidth="1.5" />
          <path d="M66.6 104 Q62.6 122 60.1 138" stroke="#D2BC92" strokeWidth="0.6" />
        </g>
        <g className={cn(ease, "origin-[68%_62%] group-hover:rotate-[-4deg] group-focus-within:rotate-[-4deg]")}>
          <path d="M70 104 Q74 124 77 140" stroke="#5E4B2E" strokeWidth="1.5" />
          <path d="M69.6 104 Q73.6 124 76.6 140" stroke="#D2BC92" strokeWidth="0.6" />
        </g>
      </svg>

      {/* wax seal */}
      <div
        aria-hidden="true"
        className="absolute left-[68.5%] top-[62%] flex aspect-square w-[24%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-shadow duration-700 ease-stage group-hover:shadow-[0_0_28px_4px_rgb(var(--gold-soft)/0.55)] group-focus-within:shadow-[0_0_28px_4px_rgb(var(--gold-soft)/0.55)] motion-reduce:transition-none"
        style={{
          background: "radial-gradient(circle at 35% 30%, #8A4A33 0%, #5E2C1D 55%, #3D1B12 100%)",
          boxShadow: "0 3px 8px rgb(0 0 0 / 0.55), inset 0 1px 1px rgb(255 255 255 / 0.18)",
        }}
      >
        <span className="flex h-[68%] w-[68%] items-center justify-center rounded-full border border-black/30 shadow-[inset_0_1px_3px_rgb(0_0_0/0.5)]">
          <span className="h-[26%] w-[26%] rotate-45 bg-[#2E140D]/80" />
        </span>
      </div>
    </div>
  );
}
