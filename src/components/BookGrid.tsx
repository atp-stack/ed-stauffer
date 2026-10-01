"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useState } from "react";
import { BookCard } from "@/components/BookCard";
import { GENRES, matchesGenre, type Book, type Genre } from "@/data/books";
import { cn } from "@/lib/cn";

type Filter = "All" | Genre;
const FILTERS: Filter[] = ["All", ...GENRES];

/** The catalogue: a genre filter bar and a grid that reflows as it filters. */
export function BookGrid({ books }: { books: Book[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? books : books.filter((book) => matchesGenre(book, filter));

  return (
    <MotionConfig reducedMotion="user">
      <div role="group" aria-label="Filter by genre" className="flex flex-wrap gap-2.5">
        {FILTERS.map((option) => {
          const active = option === filter;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(option)}
              className={cn(
                "label min-h-11 rounded-full border px-5 py-2.5 transition-colors duration-300 ease-stage",
                active
                  ? option === "Comedy"
                    ? "border-gold-soft bg-gold-soft text-ink"
                    : "border-gold bg-gold text-ink"
                  : option === "Comedy"
                    ? "border-gold-soft/50 text-gold-soft hover:border-gold-soft hover:bg-gold-soft/10"
                    : "border-smoke text-bone hover:border-gold/70 hover:text-gold-soft",
              )}
            >
              {option}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-6 text-small text-ash">
        Showing {visible.length} of {books.length} titles
      </p>

      <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-14 md:grid-cols-3 md:gap-x-8 lg:grid-cols-4 xl:grid-cols-5">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((book) => (
            <motion.li
              key={book.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <BookCard
                book={book}
                detailed
                sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 22vw, (min-width: 768px) 30vw, 45vw"
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </MotionConfig>
  );
}
