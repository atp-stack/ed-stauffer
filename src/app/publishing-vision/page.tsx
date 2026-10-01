import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { LegacySeal } from "@/components/LegacySeal";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { SocialLinks } from "@/components/SocialLinks";
import { site } from "@/data/site";
import { getAsset } from "@/lib/assets";

const description =
  "Janice Stauffer, founder of Janice Stauffer Publishing, and the mission behind The Ed Stauffer Legacy Editions: to steward, preserve and republish Ed Stauffer's ten novels.";

export const metadata: Metadata = {
  title: "Publishing Vision",
  description,
  alternates: { canonical: "/publishing-vision" },
  openGraph: { title: `The Vision Behind the Press — ${site.name}`, description, url: "/publishing-vision" },
};

// Career facts as supplied by the client. Only the faculty years are dated.
const timeline = [
  { when: "1979–2017", what: "Theatre faculty, University of Nebraska–Lincoln" },
  { what: "Resident costume designer, Nebraska Repertory Theatre", note: "Designed over 40 productions" },
  { what: "Utah Shakespeare Festival" },
  { what: "Illinois Shakespeare Festival" },
  { what: "Co-founder, Flatwater Repertory Theatre" },
  { what: "Member, United Scenic Artists", note: "USA Local 829" },
];

const researchInterests = ["19th-century men’s fashion", "Historic tailoring", "Classical fashion illustration"];

const photos = [
  { src: "/images/janice-1.jpg", alt: "Janice Stauffer smiling, hands clasped, seated in front of a bookshelf" },
  { src: "/images/janice-2.jpg", alt: "Janice Stauffer laughing, seated in front of a bookshelf" },
  { src: "/images/janice-3.jpg", alt: "Janice Stauffer smiling in conversation, in front of a bookshelf" },
  { src: "/images/janice-4.jpg", alt: "Portrait of Janice Stauffer" },
];

// TODO (client): a sentence or two for each step. Titles only until supplied.
const process: { title: string; body?: string }[] = [
  { title: "Recover the manuscript" },
  { title: "Edit with care" },
  { title: "Design the edition" },
  { title: "Bring it back to print" },
];

export default function PublishingVisionPage() {
  const logo = getAsset("/images/jsp-logo.png");

  return (
    <>
      <PageHero eyebrow="Publishing Vision" title="The Vision Behind the Press">
        {logo ? (
          <div className="rounded-[2px] bg-parchment px-8 py-6 shadow-cover sm:px-12 sm:py-8">
            <Image
              src={logo.src}
              alt={site.publisher}
              width={logo.width}
              height={logo.height}
              sizes="(min-width: 640px) 352px, 70vw"
              priority
              className="h-auto w-[min(70vw,22rem)]"
            />
          </div>
        ) : (
          <p className="label text-gold">{site.publisher}</p>
        )}
      </PageHero>

      {/* Janice */}
      <section aria-labelledby="janice-title" className="grain bg-ink py-section">
        <div className="mx-auto grid max-w-site gap-16 px-gutter lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <div>
            <Reveal>
              <SectionHeading eyebrow="Founder & Publisher" title={<span id="janice-title">Janice Stauffer</span>} />
              <div className="prose-stage mt-8">
                <p className="text-lead text-bone">
                  Janice Stauffer spent nearly four decades shaping the visual world of American theatre.
                </p>
                <p className="text-ash">
                  Janice&rsquo;s career has always thrived on the collaborative harmony between great literature and
                  visual design.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h3 className="label mb-8 mt-16 text-gold">A career in the theatre</h3>
              <ol className="relative ml-1.5 border-l border-gold/40">
                {timeline.map((item) => (
                  <li key={item.what} className="relative pb-8 pl-8 last:pb-0">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-gold shadow-[0_0_10px_rgb(var(--gold-soft)/0.6)]"
                    />
                    {item.when && <p className="label mb-1 text-gold-soft">{item.when}</p>}
                    <p className="font-display text-h3 font-semibold text-bone">{item.what}</p>
                    {item.note && <p className="mt-1 text-small text-ash">{item.note}</p>}
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.1}>
              <aside aria-labelledby="research-title" className="mt-16 border border-smoke bg-stage p-8">
                <h3 id="research-title" className="label text-gold">
                  Research interests
                </h3>
                <ul className="mt-5 space-y-2 font-display text-h3 font-medium italic text-bone">
                  {researchInterests.map((interest) => (
                    <li key={interest}>{interest}</li>
                  ))}
                </ul>
              </aside>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:sticky lg:top-28 lg:self-start">
            <ul className="grid grid-cols-2 gap-3 sm:gap-4">
              {photos.map((photo) => {
                const asset = getAsset(photo.src);
                return (
                  <li key={photo.src} className="group relative aspect-[3/4] overflow-hidden rounded-[2px] border border-smoke bg-stage">
                    {asset && (
                      <Image
                        src={asset.src}
                        alt={photo.alt}
                        fill
                        placeholder="blur"
                        blurDataURL={asset.blurDataURL}
                        sizes="(min-width: 1024px) 22vw, 45vw"
                        className="object-cover object-top transition-transform duration-700 ease-stage group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Mission */}
      <section aria-labelledby="mission-title" className="bg-parchment py-section text-ink">
        <Reveal className="mx-auto max-w-3xl px-gutter">
          <SectionHeading tone="light" eyebrow={site.publisher} title={<span id="mission-title">The Publishing Mission</span>} />
          <div className="prose-stage mt-8 text-ink/85">
            <p className="text-lead text-ink">
              Following a lifetime dedicated to dramatic storytelling, Janice established Janice Stauffer Publishing
              with a single purpose: to steward, preserve, and republish the complete 10-book literary archive of her
              late husband, author Ed Stauffer.
            </p>
            <p>
              Applying the same artistic rigor, typographic care, and deep reverence for storytelling that defined
              her design career, Janice brings Ed&rsquo;s books back into print for long-time readers and new
              audiences alike.
            </p>
          </div>
          <Button href="/books" tone="light" className="mt-10">
            Explore the Books
          </Button>
        </Reveal>
      </section>

      {/* Process */}
      <section aria-labelledby="process-title" className="grain border-t border-smoke bg-stage py-section">
        <div className="mx-auto max-w-site px-gutter">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="From manuscript to bookshelf"
              title={<span id="process-title">How a Legacy Edition is made</span>}
            />
          </Reveal>
          <ol className="mt-16 grid gap-px overflow-hidden rounded-[2px] border border-smoke bg-smoke sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <li key={step.title} className="bg-ink">
                <Reveal delay={index * 0.1} className="h-full p-8 md:p-10">
                  <p aria-hidden="true" className="font-display text-[3.5rem] font-medium italic leading-none text-gold/70">
                    {index + 1}
                  </p>
                  <h3 className="mt-6 text-h3 text-bone">{step.title}</h3>
                  {step.body && <p className="mt-3 text-small text-ash">{step.body}</p>}
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Seal */}
      <section aria-label={site.imprint} className="grain spotlight border-t border-smoke bg-ink py-section">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center px-gutter text-center">
          <LegacySeal size={320} className="h-56 w-56 sm:h-80 sm:w-80" />
          <p className="label mt-12 text-gold">{site.imprint}</p>
          <p className="mt-6 font-display text-h3 font-medium italic text-bone">{site.sealText}</p>
          <hr className="hairline my-12" />
          <p className="label mb-5 text-ash">Follow {site.publisher}</p>
          <SocialLinks />
        </Reveal>
      </section>
    </>
  );
}
