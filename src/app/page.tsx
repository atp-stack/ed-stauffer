import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookCard } from "@/components/BookCard";
import { BookCover3D } from "@/components/BookCover3D";
import { Button } from "@/components/Button";
import { Carousel } from "@/components/Carousel";
import { LegacySeal } from "@/components/LegacySeal";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Wordmark } from "@/components/Wordmark";
import { coverAlt, getBook, getFeaturedBook, sortedBooks } from "@/data/books";
import { site } from "@/data/site";
import { stageCredits } from "@/data/theatre";
import { getAsset } from "@/lib/assets";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — ${site.imprint}` },
  description: site.description,
};

// TODO (client): replace with a reader review or a line from Ed's own writing.
// Until then this is the opening line of the official synopsis of Your Soul to Keep.
const quote = {
  text: "Good and evil have always existed, and the battle between Heaven and Hell has been waged since before humankind's earliest memories.",
  slug: "your-soul-to-keep",
};

const PORTRAIT_MASK = "radial-gradient(ellipse 72% 78% at 58% 40%, black 30%, transparent 76%)";

export default function HomePage() {
  const portrait = getAsset("/images/ed-portrait-hero.jpg");
  const featured = getFeaturedBook();
  const featuredCover = getAsset(featured.cover);
  const quoteBook = getBook(quote.slug);

  return (
    <>
      {/* 1 — Curtain up */}
      <section className="grain relative flex min-h-svh flex-col justify-end overflow-hidden lg:justify-center">
        {portrait && (
          <div className="spot-up absolute inset-x-0 top-0 !z-0 h-[64svh] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[64%]">
            <Image
              src={portrait.src}
              alt="Portrait of Ed Stauffer"
              fill
              priority
              placeholder="blur"
              blurDataURL={portrait.blurDataURL}
              sizes="(min-width: 1024px) 64vw, 100vw"
              className="object-cover object-[58%_22%]"
              style={{ maskImage: PORTRAIT_MASK, WebkitMaskImage: PORTRAIT_MASK }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 mix-blend-soft-light"
              style={{ background: "radial-gradient(ellipse 50% 55% at 58% 30%, rgb(var(--gold-soft) / 0.5), transparent 70%)" }}
            />
          </div>
        )}

        <div className="mx-auto w-full max-w-site px-gutter pb-24 pt-[46svh] lg:pb-32 lg:pt-40">
          <div className="max-w-xl">
            <p className="label mb-6 text-gold">{site.imprint}</p>
            <h1>
              <Wordmark className="w-full max-w-[34rem]" sizes="(min-width: 640px) 544px, 90vw" priority />
            </h1>
            <p className="mt-8 max-w-[34ch] font-display text-h3 font-medium italic text-bone">
              Exploring timeless stories of good, evil, and the human spirit &mdash; brought to light through{" "}
              <span className="text-gold">Janice Stauffer Publishing</span>.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href="/books" size="lg">
                Explore the Books
              </Button>
              <Button href="/about-ed" variant="outline" size="lg">
                Read Ed&rsquo;s Story
              </Button>
            </div>
            <LegacySeal size={104} priority className="mt-12" />
          </div>
        </div>

        <a
          href="#featured"
          className="label absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-ash transition-colors hover:text-gold-soft lg:flex"
        >
          Scroll
          <span aria-hidden="true" className="scroll-cue block h-10 w-px bg-gradient-to-b from-gold to-transparent" />
        </a>
      </section>

      {/* 2 — Featured book */}
      <section id="featured" aria-labelledby="featured-title" className="grain scroll-mt-20 border-t border-smoke bg-ink py-section">
        <div className="mx-auto grid max-w-site items-center gap-14 px-gutter lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <Reveal className="spotlight-soft flex justify-center py-6">
            <Link href={`/books/${featured.slug}`} className="block w-[min(72%,20rem)] rounded-[2px]">
              <BookCover3D
                src={featuredCover?.src}
                blurDataURL={featuredCover?.blurDataURL}
                alt={coverAlt(featured)}
                title={featured.title}
                sizes="(min-width: 1024px) 320px, 70vw"
              />
            </Link>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="label mb-4 text-gold">Featured Legacy Edition &middot; {featured.genre}</p>
            <h2 id="featured-title" className="text-h1 text-bone">
              {featured.title}
            </h2>
            {featured.subtitle && <p className="mt-2 font-display text-h3 font-medium italic text-ash">{featured.subtitle}</p>}
            <div className="mt-6 flex items-center gap-3" aria-hidden="true">
              <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
              <span className="h-px w-20 bg-gold/70" />
            </div>
            <p className="mt-8 max-w-prose font-display text-lead font-medium italic text-bone">{featured.hook}</p>
            <p className="mt-5 max-w-prose text-ash">{featured.synopsis[0]}</p>
            <Button href={`/books/${featured.slug}`} variant="outline" className="mt-10">
              Discover the book
            </Button>
          </Reveal>
        </div>
      </section>

      {/* 3 — The Repertoire preview */}
      <section aria-labelledby="repertoire-title" className="grain border-t border-smoke bg-stage py-section">
        <Reveal className="mx-auto max-w-site px-gutter">
          <header>
            <p className="label mb-4 text-gold">The Repertoire</p>
            <h2 id="repertoire-title" className="text-h2 text-bone">
              Ten novels, from the frontier to the afterlife
            </h2>
          </header>
        </Reveal>
        <Reveal delay={0.1}>
          <Carousel label="All titles">
            {sortedBooks.map((book) => (
              <li key={book.slug} className="w-[46vw] shrink-0 snap-start sm:w-56 lg:w-60">
                <BookCard book={book} sizes="(min-width: 640px) 240px, 46vw" />
              </li>
            ))}
          </Carousel>
        </Reveal>
        <div className="mx-auto max-w-site px-gutter">
          <Button href="/books" variant="outline">
            View all {sortedBooks.length} titles <span aria-hidden="true">&rarr;</span>
          </Button>
        </div>
      </section>

      {/* 4 — The Legacy Editions */}
      <section aria-labelledby="legacy-title" className="bg-parchment py-section text-ink">
        <div className="mx-auto grid max-w-site items-center gap-12 px-gutter md:grid-cols-[auto_1fr] md:gap-20">
          <Reveal className="flex justify-center">
            <LegacySeal size={240} className="h-48 w-48 md:h-60 md:w-60" />
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading tone="light" eyebrow="The Imprint" title={<span id="legacy-title">{site.imprint}</span>} />
            {/* DRAFT — client to approve */}
            <div className="prose-stage mt-8 text-ink/85">
              <p>
                The Legacy Editions bring Ed Stauffer&rsquo;s complete body of fiction &mdash; ten novels &mdash; back
                into print. Each one is a posthumous tribute, personally edited and presented by Janice Stauffer under
                the imprint of Janice Stauffer Publishing.
              </p>
            </div>
            <Button href="/publishing-vision" tone="light" variant="outline" className="mt-10">
              The vision behind the press
            </Button>
          </Reveal>
        </div>
      </section>

      {/* 5 — Quote */}
      <section aria-label="In Ed's words" className="grain spotlight border-t border-smoke bg-ink py-section">
        <Reveal className="mx-auto max-w-4xl px-gutter text-center">
          <span aria-hidden="true" className="font-display text-[5rem] leading-none text-gold/70">
            &ldquo;
          </span>
          <figure>
            <blockquote className="-mt-6 font-display text-h2 font-medium italic text-bone">{quote.text}</blockquote>
            {quoteBook && (
              <figcaption className="label mt-8 text-ash">
                From the synopsis of{" "}
                <Link href={`/books/${quoteBook.slug}`} className="text-gold underline-offset-4 hover:text-gold-soft hover:underline">
                  {quoteBook.title}
                </Link>
              </figcaption>
            )}
          </figure>
        </Reveal>
      </section>

      {/* 6 — From the stage to the page */}
      <section aria-labelledby="stage-page-title" className="grain border-t border-smoke bg-stage py-section">
        <div className="mx-auto max-w-site px-gutter">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Two careers, one storyteller"
              title={<span id="stage-page-title">From the stage to the page</span>}
              lede="Ed spent more than thirty years in the theatre as a designer and teacher. He also wrote ten novels."
            />
          </Reveal>
          <div className="mt-16 grid gap-px overflow-hidden rounded-[2px] border border-smoke bg-smoke md:grid-cols-2">
            <Reveal className="bg-ink p-8 md:p-12">
              <h3 className="label text-gold">On the stage</h3>
              <p className="mt-3 text-small text-ash">Selected productions</p>
              <ul className="mt-8">
                {stageCredits.map((credit) => (
                  <li key={credit.production} className="border-b border-smoke py-4 font-display text-h3 font-medium italic text-bone last:border-b-0">
                    {credit.production}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.12} className="bg-ink p-8 md:p-12">
              <h3 className="label text-gold">On the page</h3>
              <p className="mt-3 text-small text-ash">The ten novels</p>
              <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
                {sortedBooks.map((book) => (
                  <li key={book.slug} className="border-b border-smoke">
                    <Link
                      href={`/books/${book.slug}`}
                      className="block py-3 text-bone transition-colors duration-300 ease-stage hover:text-gold-soft"
                    >
                      {book.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="mt-12 text-center">
            <Button href="/about-ed" variant="outline">
              Read Ed&rsquo;s Story
            </Button>
          </div>
        </div>
      </section>

      {/* 7 — Newsletter. Replaced by <NewsletterSignup /> in Phase 5. */}
      <section aria-labelledby="newsletter-title" className="grain spotlight border-t border-smoke bg-ink py-section">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center px-gutter text-center">
          <p className="label mb-4 text-gold">Stay in the audience</p>
          <h2 id="newsletter-title" className="text-h2 text-bone">
            Be notified when the next Legacy Edition is released
          </h2>
          <Button href="/contact#newsletter" size="lg" className="mt-10">
            Join the list
          </Button>
        </Reveal>
      </section>
    </>
  );
}
