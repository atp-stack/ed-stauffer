"use client";

import { useEffect, useState } from "react";
import { BookCover3D } from "@/components/BookCover3D";
import { Button } from "@/components/Button";
import { ParcelCover } from "@/components/ParcelCover";
import { coverAlt, FORTHCOMING_LABEL, sortedBooks } from "@/data/books";
import { getAsset } from "@/lib/assets";

export function FeaturedBookRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (sortedBooks.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % sortedBooks.length);
    }, 6000); // switches every 6 seconds
    return () => clearInterval(timer);
  }, []);

  const featured = sortedBooks[index];
  const cover = getAsset(featured.cover);
  const forthcoming = featured.status === "forthcoming";

  return (
    <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="mx-auto w-full max-w-[300px] lg:col-span-5">
        {forthcoming ? (
          <ParcelCover label={coverAlt(featured)} />
        ) : (
          <BookCover3D
            src={cover?.src}
            alt={coverAlt(featured)}
            priority
          />
        )}
      </div>

      <div className="lg:col-span-7">
        <p className="label mb-4 text-gold">
          Featured Legacy Edition &middot; {featured.genre}
        </p>
        <h2 id="featured-title" className="text-h1 text-bone">
          {featured.title}
        </h2>
        {featured.subtitle && (
          <p className="mt-2 font-display text-h3 font-medium italic text-ash">
            {featured.subtitle}
          </p>
        )}
        <div className="mt-6 flex items-center gap-3" aria-hidden="true">
          <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          <span className="h-px w-20 bg-gold/70" />
        </div>
        <p className="mt-8 max-w-prose font-display text-lead font-medium italic text-bone">
          {featured.hook}
        </p>
        <p className="mt-5 max-w-prose text-ash">{featured.synopsis[0]}</p>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Button href={`/books/${featured.slug}`} variant="outline">
            Discover the book
          </Button>

          {/* Dots to jump between all 10 books */}
          <div className="flex items-center gap-2" role="tablist" aria-label="Featured books">
            {sortedBooks.map((book, i) => (
              <button
                key={book.slug}
                type="button"
                aria-label={`Show ${book.title}`}
                aria-selected={i === index}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-6 bg-gold" : "w-2 bg-ash/40 hover:bg-ash"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
