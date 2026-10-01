"use client";

import { useRef, type MouseEvent, type PointerEvent, type ReactNode } from "react";

interface CarouselProps {
  /** Accessible name, e.g. "All titles". */
  label: string;
  /** One <li> per slide. */
  children: ReactNode;
}

const arrow =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors duration-300 ease-stage hover:border-gold-soft hover:text-gold-soft";

// Lines the first slide up with the site container (max-w-site + gutter)
// while letting the shelf run off both edges of the screen.
const GUTTER = "clamp(1.25rem, 4vw, 3rem)";
const EDGE = `max(${GUTTER}, calc((100vw - 80rem) / 2 + ${GUTTER}))`;

/** Horizontal shelf: native scrolling with snap, mouse drag, and arrow
 *  buttons. Slides are ordinary links, so it is keyboard-navigable. */
export function Carousel({ label, children }: CarouselProps) {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startLeft: 0 });

  function page(direction: 1 | -1) {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  }

  function onPointerDown(event: PointerEvent<HTMLUListElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0 || !track.current) return;
    drag.current = { active: true, moved: false, startX: event.clientX, startLeft: track.current.scrollLeft };
  }

  function onPointerMove(event: PointerEvent<HTMLUListElement>) {
    const el = track.current;
    if (!drag.current.active || !el) return;
    const dx = event.clientX - drag.current.startX;
    if (Math.abs(dx) > 5 && !drag.current.moved) {
      drag.current.moved = true;
      el.style.scrollSnapType = "none";
      el.style.cursor = "grabbing";
    }
    if (drag.current.moved) el.scrollLeft = drag.current.startLeft - dx;
  }

  function endDrag() {
    const el = track.current;
    drag.current.active = false;
    if (el) {
      el.style.scrollSnapType = "";
      el.style.cursor = "";
    }
  }

  // A drag must not count as a click on the book underneath.
  function onClickCapture(event: MouseEvent<HTMLUListElement>) {
    if (drag.current.moved) {
      event.preventDefault();
      event.stopPropagation();
      drag.current.moved = false;
    }
  }

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="mx-auto mb-8 flex max-w-site justify-end gap-3 px-gutter">
        <button type="button" className={arrow} aria-label="Scroll back" onClick={() => page(-1)}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button type="button" className={arrow} aria-label="Scroll forward" onClick={() => page(1)}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      <ul
        ref={track}
        className="flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto pb-10 pt-6 [scrollbar-width:none] md:gap-10 [&::-webkit-scrollbar]:hidden"
        style={{ paddingInline: EDGE, scrollPaddingInline: EDGE }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(event) => event.preventDefault()}
      >
        {children}
      </ul>
    </div>
  );
}
