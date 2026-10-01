import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookCard } from "@/components/BookCard";
import { BookCover3D } from "@/components/BookCover3D";
import { Button } from "@/components/Button";
import { Carousel } from "@/components/Carousel";
import { JsonLd } from "@/components/JsonLd";
import { ParcelCover } from "@/components/ParcelCover";
import { Reveal } from "@/components/Reveal";
import { coverAlt, FORTHCOMING_LABEL, getBook, sortedBooks, type Book } from "@/data/books";
import { site } from "@/data/site";
import { getAsset } from "@/lib/assets";
import { cn } from "@/lib/cn";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return sortedBooks.map((book) => ({ slug: book.slug }));
}

function fullTitle(book: Book): string {
  return book.subtitle ? `${book.title}: ${book.subtitle}` : book.title;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) return {};

  const cover = book.status === "available" ? getAsset(book.cover) : null;
  const title = `${fullTitle(book)} by Ed Stauffer`;
  const images = cover ? [{ url: cover.src, width: cover.width, height: cover.height, alt: coverAlt(book) }] : undefined;

  return {
    title,
    description: book.hook,
    alternates: { canonical: `/books/${book.slug}` },
    openGraph: { type: "book", title, description: book.hook, url: `/books/${book.slug}`, images, authors: ["Ed Stauffer"] },
    twitter: { card: "summary_large_image", title, description: book.hook, images: cover ? [cover.src] : undefined },
  };
}

function buyLinks(book: Book): { label: string; url: string }[] {
  const { amazon, bn, bookshop, other } = book.buyLinks;
  return [
    amazon && { label: "Amazon", url: amazon },
    bn && { label: "Barnes & Noble", url: bn },
    bookshop && { label: "Bookshop.org", url: bookshop },
    other,
  ].filter((link): link is { label: string; url: string } => Boolean(link));
}

function PlaybillHeading({ children, id }: { children: string; id: string }) {
  return (
    <div className="mb-8 flex items-center gap-5">
      <h2 id={id} className="label shrink-0 text-gold">
        {children}
      </h2>
      <span aria-hidden="true" className="h-px flex-1 bg-smoke" />
    </div>
  );
}

export default async function BookPage({ params }: Props) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();

  const forthcoming = book.status === "forthcoming";
  const cover = getAsset(book.cover);
  const links = buyLinks(book);
  const index = sortedBooks.findIndex((entry) => entry.slug === book.slug);
  const previous = sortedBooks[index - 1];
  const next = sortedBooks[index + 1];
  const others = sortedBooks.filter((entry) => entry.slug !== book.slug);

  const details = [
    { term: "Genre", value: book.genre },
    book.setting && { term: "Setting", value: book.setting },
    book.formats.length > 0 && { term: book.formats.length > 1 ? "Formats" : "Format", value: book.formats.join(" · ") },
    book.pages && { term: "Pages", value: String(book.pages) },
    book.isbn && { term: "ISBN", value: book.isbn },
  ].filter((row): row is { term: string; value: string } => Boolean(row));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    ...(book.subtitle ? { alternativeHeadline: book.subtitle } : {}),
    author: { "@type": "Person", name: "Ed Stauffer" },
    editor: { "@type": "Person", name: "Janice Stauffer" },
    publisher: { "@type": "Organization", name: site.publisher },
    genre: book.genre,
    inLanguage: "en",
    description: book.synopsis.join("\n\n"),
    url: `${site.url}/books/${book.slug}`,
    ...(!forthcoming && cover ? { image: `${site.url}${cover.src}` } : {}),
    ...(book.isbn ? { isbn: book.isbn } : {}),
    ...(book.pages ? { numberOfPages: book.pages } : {}),
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <article>
        <div className="grain border-b border-smoke">
          <div className="mx-auto grid max-w-site gap-12 px-gutter pb-section pt-32 md:pt-40 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            {/* Cover */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="spotlight-soft group flex justify-center py-6">
                <div className="w-[min(70%,22rem)]">
                  {forthcoming ? (
                    <ParcelCover label={coverAlt(book)} />
                  ) : (
                    <BookCover3D
                      src={cover?.src}
                      blurDataURL={cover?.blurDataURL}
                      alt={coverAlt(book)}
                      title={book.title}
                      sizes="(min-width: 1024px) 352px, 70vw"
                      priority
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Programme */}
            <div>
              <nav aria-label="Breadcrumb" className="label mb-8 text-ash">
                <Link href="/books" className="transition-colors hover:text-gold-soft">
                  The Repertoire
                </Link>
                <span aria-hidden="true" className="mx-3 text-smoke">
                  /
                </span>
                <span aria-current="page" className={book.genre === "Comedy" ? "text-gold-soft" : "text-gold"}>
                  {book.genre}
                </span>
              </nav>

              <h1 className="text-display text-bone">{book.title}</h1>
              {book.subtitle && <p className="mt-3 font-display text-h3 font-medium italic text-ash">{book.subtitle}</p>}
              <p className="label mt-6 text-bone">By Ed Stauffer</p>
              {forthcoming && <p className="mt-4 font-display text-lead italic text-gold-soft">{FORTHCOMING_LABEL}</p>}

              <div className="mt-8 flex items-center gap-3" aria-hidden="true">
                <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
                <span className="h-px w-24 bg-gold/70" />
              </div>

              <p className="mt-8 max-w-prose font-display text-lead font-medium italic text-bone">{book.hook}</p>

              <dl className="mt-10 grid max-w-prose grid-cols-[auto_1fr] gap-x-8 gap-y-3 border-y border-smoke py-6">
                {details.map((row) => (
                  <div key={row.term} className="contents">
                    <dt className="label pt-1 text-ash">{row.term}</dt>
                    <dd className="text-bone">{row.value}</dd>
                  </div>
                ))}
              </dl>

              {/* Where to buy */}
              <div className="mt-10">
                {forthcoming ? (
                  <>
                    <p className="max-w-prose text-ash">
                      This title has not been released yet. Join the list to be notified when it is.
                    </p>
                    {/* Replaced by <NewsletterSignup /> in Phase 5. */}
                    <Button href="/contact#newsletter" size="lg" className="mt-6">
                      Notify me when it&rsquo;s released
                    </Button>
                  </>
                ) : links.length > 0 ? (
                  <ul className="flex flex-wrap gap-4">
                    {links.map((link, i) => (
                      <li key={link.url}>
                        <Button
                          href={link.url}
                          variant={i === 0 ? "solid" : "outline"}
                          size="lg"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label}
                        </Button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <>
                    <p className="label text-ash">Retailer links coming soon</p>
                    <Button href="/contact#newsletter" variant="outline" className="mt-5">
                      Tell me when it&rsquo;s available
                    </Button>
                  </>
                )}
              </div>

              {/* Synopsis */}
              <section aria-labelledby="synopsis" className="mt-16">
                <PlaybillHeading id="synopsis">Synopsis</PlaybillHeading>
                <div className="prose-stage">
                  {book.synopsis.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>

              {book.themes.length > 0 && (
                <section aria-labelledby="themes" className="mt-14">
                  <PlaybillHeading id="themes">Themes</PlaybillHeading>
                  <ul className="flex flex-wrap gap-2.5">
                    {book.themes.map((theme) => (
                      <li key={theme} className="rounded-full border border-smoke px-4 py-1.5 text-small text-bone">
                        {theme}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {book.contentNotes.length > 0 && (
                <p className="mt-14 max-w-prose border-l border-ember/70 pl-5 text-small text-ash">
                  <span className="label mr-3 text-bone">Content notes</span>
                  This book contains {book.contentNotes.join(", ")}.
                </p>
              )}
            </div>
          </div>
        </div>

        {book.excerpt && book.excerpt.length > 0 && (
          <section aria-labelledby="excerpt" className="bg-stage py-section">
            <Reveal className="mx-auto max-w-3xl px-gutter">
              <h2 id="excerpt" className="label mb-10 text-center text-gold">
                Read the Opening
              </h2>
              <div className="rounded-[2px] bg-parchment px-7 py-12 text-ink shadow-cover sm:px-14 sm:py-16">
                <p className="label mb-8 text-center text-gold-deep">{book.title}</p>
                <div className="mx-auto max-w-[60ch] font-body text-body-lg leading-[1.8] [&>p+p]:indent-8 [&>p:first-child]:first-letter:float-left [&>p:first-child]:first-letter:pr-2 [&>p:first-child]:first-letter:font-display [&>p:first-child]:first-letter:text-[3.6rem] [&>p:first-child]:first-letter:font-semibold [&>p:first-child]:first-letter:leading-[0.85]">
                  {book.excerpt.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>
        )}

        {book.editorsNote && book.editorsNote.length > 0 && (
          <section aria-labelledby="editors-note" className="grain border-t border-smoke py-section">
            <Reveal className="mx-auto max-w-3xl px-gutter">
              <PlaybillHeading id="editors-note">Editor&rsquo;s Note from Janice</PlaybillHeading>
              <div className="prose-stage border-l border-gold/60 pl-6 font-display text-lead italic text-bone">
                {book.editorsNote.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <p className="label mt-8 pl-6 text-ash">Janice Stauffer</p>
            </Reveal>
          </section>
        )}

        {book.praise.length > 0 && (
          <section aria-labelledby="praise" className="grain spotlight border-t border-smoke py-section">
            <div className="mx-auto max-w-3xl px-gutter">
              <PlaybillHeading id="praise">Praise</PlaybillHeading>
              <ul className="space-y-12">
                {book.praise.map((item) => (
                  <li key={item.quote}>
                    <Reveal>
                      <figure>
                        <blockquote className="font-display text-h3 font-medium italic text-bone">
                          &ldquo;{item.quote}&rdquo;
                        </blockquote>
                        <figcaption className="label mt-4 text-ash">{item.source}</figcaption>
                      </figure>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </article>

      {/* Previous / next */}
      <nav aria-label="More titles" className="border-b border-smoke bg-ink">
        <div className="mx-auto grid max-w-site grid-cols-2 gap-px px-gutter">
          {[
            { book: previous, label: "Previous title", align: "text-left" },
            { book: next, label: "Next title", align: "text-right" },
          ].map(({ book: neighbour, label, align }) => (
            <div key={label} className={cn("py-10", align)}>
              {neighbour && (
                <Link href={`/books/${neighbour.slug}`} className="group inline-block">
                  <span className="label text-ash">{label}</span>
                  <span className="mt-2 block font-display text-h3 font-semibold text-bone transition-colors duration-300 ease-stage group-hover:text-gold-soft">
                    {neighbour.title}
                  </span>
                </Link>
              )}
            </div>
          ))}
        </div>
      </nav>

      {/* More from Ed Stauffer */}
      <section aria-labelledby="more-title" className="grain bg-stage py-section">
        <div className="mx-auto max-w-site px-gutter">
          <p className="label mb-4 text-gold">The Repertoire</p>
          <h2 id="more-title" className="text-h2 text-bone">
            More from Ed Stauffer
          </h2>
        </div>
        <Carousel label="More from Ed Stauffer">
          {others.map((other) => (
            <li key={other.slug} className="w-[46vw] shrink-0 snap-start sm:w-56 lg:w-60">
              <BookCard book={other} sizes="(min-width: 640px) 240px, 46vw" />
            </li>
          ))}
        </Carousel>
        <div className="mx-auto max-w-site px-gutter">
          <Button href="/books" variant="outline">
            View all {sortedBooks.length} titles <span aria-hidden="true">&rarr;</span>
          </Button>
        </div>
      </section>
    </>
  );
}
