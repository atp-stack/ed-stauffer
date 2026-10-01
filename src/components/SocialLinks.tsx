import type { ReactNode } from "react";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";

const icons: Record<string, ReactNode> = {
  Facebook: <path d="M14 8.5V7a1.5 1.5 0 0 1 1.5-1.5H17V2.5h-2.5A4.5 4.5 0 0 0 10 7v1.5H7.5v3H10v10h4v-10h2.5l.5-3H14Z" />,
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </>
  ),
};

interface SocialLinksProps {
  /** Set to "light" on parchment sections. */
  tone?: "dark" | "light";
  className?: string;
}

export function SocialLinks({ tone = "dark", className }: SocialLinksProps) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {site.social.map((link) => (
        <li key={link.name}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label} (opens in a new tab)`}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 ease-stage",
              tone === "light"
                ? "border-gold-deep/50 text-gold-deep hover:bg-gold-deep/10"
                : "border-gold/40 text-gold hover:border-gold-soft hover:text-gold-soft hover:shadow-glow",
            )}
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {icons[link.name]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
