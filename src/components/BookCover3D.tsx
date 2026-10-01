"use client";

import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import type { PointerEvent } from "react";
import { cn } from "@/lib/cn";

interface BookCover3DProps {
  /** Omit when the cover file is missing — a neutral placeholder is shown. */
  src?: string;
  alt: string;
  /** Shown on the placeholder when there is no cover image. */
  title: string;
  blurDataURL?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

const SPRING = { stiffness: 170, damping: 20, mass: 0.6 };

/** A book cover under a moving spotlight: tilts toward the pointer with a
 *  travelling specular highlight, a slight lift and a gold rim light.
 *  Static on touch devices and under prefers-reduced-motion. */
export function BookCover3D({
  src,
  alt,
  title,
  blurDataURL,
  sizes = "(min-width: 1280px) 18vw, (min-width: 768px) 30vw, 45vw",
  priority,
  className,
}: BookCover3DProps) {
  const reduce = useReducedMotion();

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const hover = useMotionValue(0);

  const x = useSpring(pointerX, SPRING);
  const y = useSpring(pointerY, SPRING);
  const lit = useSpring(hover, SPRING);

  const rotateY = useTransform(x, [0, 1], [-13, 13]);
  const rotateX = useTransform(y, [0, 1], [9, -9]);
  const lift = useTransform(lit, [0, 1], [0, -8]);
  const glareX = useTransform(x, (v) => v * 100);
  const glareY = useTransform(y, (v) => v * 100);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgb(255 244 214 / 0.38), transparent 58%)`;
  const haloOpacity = useTransform(lit, [0, 1], [0, 0.55]);

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width);
    pointerY.set((event.clientY - rect.top) / rect.height);
    hover.set(1);
  }

  function handleLeave() {
    pointerX.set(0.5);
    pointerY.set(0.5);
    hover.set(0);
  }

  return (
    <div
      className={cn("relative aspect-[5/8] w-full [perspective:1100px]", className)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {/* warm halo behind the book */}
      <motion.div
        aria-hidden="true"
        className="absolute -inset-[12%] rounded-full bg-gold-soft/40 blur-3xl"
        style={{ opacity: haloOpacity }}
      />

      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        style={{ rotateX, rotateY, y: lift }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-[2px_4px_4px_2px] bg-stage shadow-cover">
          {src ? (
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              priority={priority}
              placeholder={blurDataURL ? "blur" : "empty"}
              blurDataURL={blurDataURL}
              className="object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label={alt}
              className="flex h-full w-full flex-col items-center justify-center gap-4 border border-smoke bg-gradient-to-b from-stage to-ink p-[10%] text-center"
            >
              <span className="h-px w-8 bg-gold/60" />
              <span className="font-display text-[clamp(1rem,2.2vw,1.5rem)] font-semibold leading-tight text-bone">
                {title}
              </span>
              <span className="label text-[0.625rem] text-ash">Ed Stauffer</span>
              <span className="h-px w-8 bg-gold/60" />
            </div>
          )}

          {/* spine shadow */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-[7%] bg-gradient-to-r from-black/55 via-black/10 to-transparent"
          />
          {/* travelling specular highlight */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 mix-blend-soft-light"
            style={{ backgroundImage: glare, opacity: lit }}
          />
          {/* gold rim light */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgb(var(--gold-soft)/0.75)]"
            style={{ opacity: lit }}
          />
        </div>
      </motion.div>
    </div>
  );
}
