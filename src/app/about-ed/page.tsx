import type { Metadata } from "next";
import Image from "next/image";
import { BookCard } from "@/components/BookCard";
import { Button } from "@/components/Button";
import { GhostLight } from "@/components/GhostLight";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { sortedBooks } from "@/data/books";
import { site } from "@/data/site";
import { stageCredits } from "@/data/theatre";
import { getAsset } from "@/lib/assets";

const tagline = "Educator, master of stagecraft, and author of ten original works.";

export const metadata: Metadata = {
  title: "About Ed",
  description: `Ed Stauffer: ${tagline.charAt(0).toLowerCase()}${tagline.slice(1)} His life in the theatre and on the page.`,
  alternates: { canonical: "/about-ed" },
  openGraph: { title: `About Ed Stauffer — ${site.name}`, description: tagline, url: "/about-ed", type: "profile" },
};

const PORTRAIT_MASK = "radial-gradient(ellipse 78% 82% at 50% 42%, black 42%, transparent 82%)";

// Facts as supplied by the client.
const career = [
  { term: "Teaching", value: "Associate Professor, Department of Theatre Arts, UNL, for over thirty years" },
  { term: "School", value: "Johnny Carson School of Theatre and Film" },
  { term: "Company", value: "Resident designer, Nebraska Repertory Theatre" },
  { term: "Union", value: "Member, United Scenic Artists" },
  { term: "Craft", value: "Scenic design, lighting design and technical direction" },
];

export default function AboutEdPage() {
  const portrait = getAsset("/images/ed-portrait-about.jpg");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ed Stauffer",
    description: tagline,
    jobTitle: "Author",
    url: `${site.url}/about-ed`,
    ...(portrait ? { image: `${site.url}${portrait.src}` } : {}),
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <PageHero
        eyebrow="About the Author"
        title="Ed Stauffer"
        lede={tagline}
        align="left"
        media={
          portrait && (
            <div className="spot-up relative mx-auto aspect-[4/3] w-full max-w-xl">
              <Image
                src={portrait.src}
                alt="Portrait of Ed Stauffer, chin resting on his hand"
                fill
                priority
                placeholder="blur"
                blurDataURL={portrait.blurDataURL}
                sizes="(min-width: 1024px) 40vw, 92vw"
                className="object-cover grayscale"
                style={{ maskImage: PORTRAIT_MASK, WebkitMaskImage: PORTRAIT_MASK }}
              />
            </div>
          )
        }
      />

      {/* Biography */}
      <section aria-labelledby="bio-title" className="grain bg-ink py-section">
        <div className="mx-auto grid max-w-site gap-14 px-gutter lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <Reveal>
            <SectionHeading eyebrow="Biography" title={<span id="bio-title">A life in two arts</span>} />
            <div className="prose-stage mt-8">
              <p className="text-lead text-bone">
                Ed Stauffer was a storyteller whose creative life spanned both written narrative and stagecraft.
              </p>
              <p>
                For over thirty years, he served as an Associate Professor for the Department of Theatre Arts at UNL
                and a cornerstone of the Nebraska Repertory Theatre and the Johnny Carson School of Theatre and Film.
              </p>
              <p>
                A proud member of United Scenic Artists, Ed was widely recognized for his scenic designs, lighting
                design, and technical direction on productions like <cite>Metamorphoses</cite>, <cite>Deathtrap</cite>,{" "}
                <cite>Noises Off</cite>, and <cite>The Fantasticks</cite>.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <dl className="border-t border-smoke">
              {career.map((row) => (
                <div key={row.term} className="grid gap-1 border-b border-smoke py-5 sm:grid-cols-[7rem_1fr] sm:gap-6">
                  <dt className="label pt-1 text-gold">{row.term}</dt>
                  <dd className="text-bone">{row.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Selected Stage Credits — a programme page */}
      <section aria-labelledby="credits-title" className="bg-stage py-section">
        <Reveal className="mx-auto max-w-2xl px-gutter">
          <div className="relative bg-parchment px-8 py-14 text-center text-ink shadow-cover sm:px-16 sm:py-20">
            <div aria-hidden="true" className="pointer-events-none absolute inset-3 border border-gold-deep/50 sm:inset-5" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-[1.125rem] border border-gold-deep/25 sm:inset-[1.625rem]" />
            <p className="label text-gold-deep">Programme</p>
            <h2 id="credits-title" className="mt-4 text-h2 text-ink">
              Selected Stage Credits
            </h2>
            <div className="mt-6 flex items-center justify-center gap-3" aria-hidden="true">
              <span className="h-px w-12 bg-gold-deep/70" />
              <span className="h-1.5 w-1.5 rotate-45 bg-gold-deep" />
              <span className="h-px w-12 bg-gold-deep/70" />
            </div>
            <ul className="mt-10 space-y-5">
              {stageCredits.map((credit) => (
                <li key={credit.production}>
                  <cite className="font-display text-h3 font-semibold italic text-ink">{credit.production}</cite>
                  {(credit.role || credit.venue || credit.year) && (
                    <p className="mt-1 text-small text-ink/70">
                      {[credit.role, credit.venue, credit.year].filter(Boolean).join(" · ")}
                    </p>
                  )}
                </li>
              ))}
            </ul>
            <p className="label mt-12 text-ink/70">Scenic design &middot; Lighting design &middot; Technical direction</p>
          </div>
        </Reveal>
      </section>

      {/* Mentor & educator */}
      <section aria-labelledby="mentor-title" className="grain border-t border-smoke bg-ink py-section">
        <Reveal className="mx-auto max-w-3xl px-gutter text-center">
          <SectionHeading align="center" eyebrow="In the classroom" title={<span id="mentor-title">Mentor &amp; educator</span>} />
          <p className="mx-auto mt-8 max-w-prose text-lead text-ash">
            A mentor to generations of theatre, film, and television artists.
          </p>
          {/* TODO (client): tributes from former students and colleagues go here. */}
          <div className="mx-auto mt-12 max-w-xl border border-smoke bg-stage p-8">
            <p className="text-bone">Were you one of Ed&rsquo;s students or colleagues? We would be glad to hear your memories of him.</p>
            <Button href="/contact" variant="outline" className="mt-6">
              Share a memory
            </Button>
          </div>
        </Reveal>
      </section>

      {/* The writer */}
      <section aria-labelledby="writer-title" className="grain border-t border-smoke bg-stage py-section">
        <div className="mx-auto max-w-site px-gutter">
          <Reveal>
            <SectionHeading
              eyebrow="The writer"
              title={<span id="writer-title">Ten original works</span>}
              lede="Beyond his work on the stage and his legacy as a mentor to generations of theatre, film, and television artists, Ed was a prolific writer. He authored ten complete books — ranging from high-stakes thrillers to deep explorations of moral conflict and unseen forces."
            />
          </Reveal>
          <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 md:gap-x-8 lg:grid-cols-5">
            {sortedBooks.map((book, index) => (
              <li key={book.slug}>
                <Reveal delay={(index % 5) * 0.06}>
                  <BookCard book={book} sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 45vw" />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The ghost light */}
      <section aria-labelledby="ghost-light-title" className="grain border-t border-smoke bg-black py-[clamp(7rem,16vw,13rem)]">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center px-gutter text-center">
          <GhostLight size={220} />
          <h2 id="ghost-light-title" className="mt-14 font-display text-h2 font-medium italic text-bone">
            The light stays on.
          </h2>
          <p className="mt-6 max-w-[52ch] text-ash">
            Today, his entire literary body of work is republished through Janice Stauffer Publishing, ensuring his
            imagination, compelling characters, and voice remain accessible to readers everywhere.
          </p>
          <Button href="/books" variant="outline" className="mt-10">
            Read his stories
          </Button>
        </Reveal>
      </section>
    </>
  );
}
