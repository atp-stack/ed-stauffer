import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "solid" | "outline" | "ghost";
type Size = "md" | "lg";

const base =
  "label inline-flex items-center justify-center gap-3 rounded-[2px] border font-medium transition-[color,background-color,border-color,box-shadow] duration-300 ease-stage disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  solid: "border-gold bg-gold text-ink hover:border-gold-soft hover:bg-gold-soft hover:shadow-glow",
  outline: "border-gold/70 text-gold hover:border-gold-soft hover:bg-gold/10 hover:text-gold-soft hover:shadow-glow",
  ghost: "border-transparent text-bone hover:text-gold-soft",
};

// On parchment, gold needs to be darker to pass AA.
const onLight: Record<Variant, string> = {
  solid: "border-ink bg-ink text-parchment hover:border-navy hover:bg-navy",
  outline: "border-gold-deep text-gold-deep hover:bg-gold-deep/10",
  ghost: "border-transparent text-ink hover:text-gold-deep",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-6 py-3",
  lg: "min-h-[3.25rem] px-8 py-4",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  /** Set when the button sits on a parchment section. */
  tone?: "dark" | "light";
  children: ReactNode;
  className?: string;
}

type ButtonAsLink = CommonProps & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;
type ButtonAsButton = CommonProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "solid", size = "md", tone = "dark", className, children, ...rest } = props;
  const classes = cn(base, (tone === "light" ? onLight : variants)[variant], sizes[size], className);

  if (rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    const external = /^(https?:|mailto:|tel:)/.test(href);
    return external ? (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    ) : (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...(rest as ComponentPropsWithoutRef<"button">)}>
      {children}
    </button>
  );
}
