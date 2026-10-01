"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface CursorSpotlightProps {
  children: ReactNode;
  className?: string;
}

/** A soft circle of light that follows the pointer across a dark section.
 *  Desktop pointers only; hidden on touch and under reduced motion. */
export function CursorSpotlight({ children, className }: CursorSpotlightProps) {
  const light = useRef<HTMLDivElement>(null);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const el = light.current;
    if (!el || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    el.style.setProperty("--x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--y", `${event.clientY - rect.top}px`);
    el.style.opacity = "1";
  }

  function onPointerLeave() {
    if (light.current) light.current.style.opacity = "0";
  }

  return (
    <div className={cn("relative", className)} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <div
        ref={light}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 ease-stage motion-reduce:hidden [@media(hover:none)]:hidden"
        style={{
          background:
            "radial-gradient(440px circle at var(--x, 50%) var(--y, 50%), rgb(var(--gold-soft) / 0.11), transparent 70%)",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
