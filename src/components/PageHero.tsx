import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface PageHeroProps {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  /** "spotlight" = warm key light; "smoke" = soft ink-wash atmosphere. */
  backdrop?: "spotlight" | "smoke";
  align?: "left" | "center";
  /** Optional content under the lede (buttons, a logotype, …). */
  children?: ReactNode;
  /** Optional media on the right at desktop widths (e.g. a portrait). */
  media?: ReactNode;
  className?: string;
}

/** The hero used by every inner page, so they all open the same way. */
export function PageHero({
  eyebrow,
  title,
  lede,
  backdrop = "spotlight",
  align = "center",
  children,
  media,
  className,
}: PageHeroProps) {
  const centered = align === "center" && !media;

  return (
    <section className={cn("grain relative overflow-hidden border-b border-smoke", className)}>
      {backdrop === "smoke" ? (
        <div aria-hidden="true" className="absolute inset-0 !z-0">
          <div className="absolute -left-[10%] top-[8%] h-[75%] w-[60%] rounded-full bg-[#8A99B4]/[0.16] blur-[90px]" />
          <div className="absolute -right-[5%] top-[30%] h-[70%] w-[50%] rounded-full bg-[#6F7C93]/[0.14] blur-[110px]" />
          <div className="absolute left-[30%] top-[-20%] h-[60%] w-[45%] rounded-full bg-[#B9C3D6]/[0.08] blur-[80px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink" />
        </div>
      ) : (
        <div aria-hidden="true" className="spotlight absolute inset-0 !z-0" />
      )}

      <div
        className={cn(
          "mx-auto grid max-w-site items-center gap-12 px-gutter pb-20 pt-36 md:pb-28 md:pt-48",
          Boolean(media) && "lg:grid-cols-[1.1fr_0.9fr]",
        )}
      >
        <div className={cn("flex flex-col", centered ? "items-center text-center" : "items-start text-left")}>
          {eyebrow && <p className="label mb-5 text-gold">{eyebrow}</p>}
          <h1 className="text-display text-bone">{title}</h1>
          <div className="mt-8 flex items-center gap-3" aria-hidden="true">
            {centered && <span className="h-px w-14 bg-gold/70 sm:w-24" />}
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
            <span className="h-px w-14 bg-gold/70 sm:w-24" />
          </div>
          {lede && <p className="mt-8 max-w-prose text-lead text-ash">{lede}</p>}
          {children && <div className="mt-10">{children}</div>}
        </div>
        {media && <div>{media}</div>}
      </div>
    </section>
  );
}
