import Link from "next/link";
import { BookCover3D } from "@/components/BookCover3D";
import { ParcelCover } from "@/components/ParcelCover";
import { coverAlt, FORTHCOMING_LABEL, type Book } from "@/data/books";
import { getAsset } from "@/lib/assets";
import { cn } from "@/lib/cn";

interface BookCardProps {
  book: Book;
  /** Show the one-line hook, setting and "Read more" (catalogue grid). */
  detailed?: boolean;
  sizes?: string;
  className?: string;
}

/** A cover with its text directly beneath it, so it is always clear which
 *  words belong to which book. The whole card is one link. */
export function BookCard({ book, detailed = false, sizes, className }: BookCardProps) {
  const cover = getAsset(book.cover);
  const forthcoming = book.status === "forthcoming";

  return (
    <article className={cn("group", className)}>
      <Link href={`/books/${book.slug}`} className="block rounded-[2px]" draggable={false}>
        {forthcoming ? (
          <ParcelCover label={coverAlt(book)} />
        ) : (
          <BookCover3D
            src={cover?.src}
            blurDataURL={cover?.blurDataURL}
            alt={coverAlt(book)}
            title={book.title}
            sizes={sizes}
          />
        )}
        <p className={cn("label mt-6", book.genre === "Comedy" ? "text-gold-soft" : "text-gold")}>{book.genre}</p>
        <h3 className="mt-2 text-h3 text-bone transition-colors duration-300 ease-stage group-hover:text-gold-soft">
          {book.title}
        </h3>
        {forthcoming && <p className="mt-1 text-small italic text-gold-soft">{FORTHCOMING_LABEL}</p>}
        {detailed && (
          <>
            {book.setting && (
              <p className="mt-1 text-small italic text-ash">
                <span className="sr-only">Where it&rsquo;s set: </span>
                {book.setting}
              </p>
            )}
            <p className="mt-3 text-small text-bone/90">{book.hook}</p>
            <p className="label mt-4 text-gold">
              Read more <span aria-hidden="true">&rarr;</span>
            </p>
          </>
        )}
      </Link>
    </article>
  );
}
