import type { Metadata } from "next";
import { BookGrid } from "@/components/BookGrid";
import { CursorSpotlight } from "@/components/CursorSpotlight";
import { PageHero } from "@/components/PageHero";
import { sortedBooks } from "@/data/books";
import { site } from "@/data/site";

const description =
  "The Repertoire: all ten novels by Ed Stauffer in The Ed Stauffer Legacy Editions — crime, thrillers, the supernatural, a western, a holiday fable and a comedy.";

export const metadata: Metadata = {
  title: "The Repertoire — Books",
  description,
  alternates: { canonical: "/books" },
  openGraph: { title: `The Repertoire — ${site.name}`, description, url: "/books" },
};

export default function BooksPage() {
  return (
    <>
      <PageHero
        eyebrow={site.imprint}
        title="The Repertoire"
        lede="Ten novels by Ed Stauffer, each personally edited and presented by Janice Stauffer."
        backdrop="smoke"
      />
      <section aria-label="All titles" className="grain bg-ink">
        <CursorSpotlight>
          <div className="mx-auto max-w-site px-gutter py-section">
            <BookGrid books={sortedBooks} />
          </div>
        </CursorSpotlight>
      </section>
    </>
  );
}
