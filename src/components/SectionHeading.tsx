import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  /** Optional supporting line under the rule. */
  lede?: ReactNode;
  align?: "left" | "center";
  /** Set to "light" on parchment sections. */
  tone?: "dark" | "light";
  as?: "h1" | "h2" | "h3";
  className?: string;
}

/** Programme-style heading: small-caps eyebrow, serif title, gold rule. */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  tone = "dark",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  const light = tone === "light";
  const rule = light ? "bg-gold-deep/70" : "bg-gold/70";

  return (
    <header className={cn("flex flex-col", centered ? "items-center text-center" : "items-start text-left", className)}>
      {eyebrow && <p className={cn("label mb-4", light ? "text-gold-deep" : "text-gold")}>{eyebrow}</p>}
      <Tag className={cn(Tag === "h1" ? "text-h1" : "text-h2", light ? "text-ink" : "text-bone")}>{title}</Tag>
      <div className="mt-6 flex items-center gap-3" aria-hidden="true">
        {centered && <span className={cn("h-px w-12 sm:w-20", rule)} />}
        <span className={cn("h-1.5 w-1.5 rotate-45", light ? "bg-gold-deep" : "bg-gold")} />
        <span className={cn("h-px w-12 sm:w-20", rule)} />
      </div>
      {lede && <p className={cn("mt-6 max-w-prose text-lead", light ? "text-ink/80" : "text-ash")}>{lede}</p>}
    </header>
  );
}
