import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BookCover3D } from "@/components/BookCover3D";
import { Button } from "@/components/Button";
import { GhostLight } from "@/components/GhostLight";
import { LegacySeal } from "@/components/LegacySeal";
import { PageHero } from "@/components/PageHero";
import { SocialLinks } from "@/components/SocialLinks";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { coverAlt, getBook } from "@/data/books";
import { getAsset } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

const INK = "#0A0A0B";
const PARCHMENT = "#F1ECE2";

const palette = [
  { name: "ink", hex: "#0A0A0B", use: "Page background" },
  { name: "stage", hex: "#141416", use: "Raised surfaces, cards" },
  { name: "smoke", hex: "#2A2A2E", use: "Borders, dividers" },
  { name: "parchment", hex: "#F1ECE2", use: "Light sections" },
  { name: "gold", hex: "#C9A24A", use: "Key light: accents, links, seal" },
  { name: "gold-soft", hex: "#E6C97A", use: "Glows, hover halos" },
  { name: "gold-deep", hex: "#7A5C1E", use: "Gold text on parchment", on: PARCHMENT },
  { name: "navy", hex: "#1C2742", use: "From the Legacy seal; secondary", on: PARCHMENT },
  { name: "ember", hex: "#B4442A", use: "Sparing warmth accent — not body text" },
  { name: "bone", hex: "#E8E4DC", use: "Body text on dark" },
  { name: "ash", hex: "#9B978F", use: "Muted text" },
];

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const typeScale = [
  { token: "text-display", className: "font-display text-display font-semibold", sample: "The ghost light" },
  { token: "text-h1", className: "font-display text-h1 font-semibold", sample: "The Repertoire" },
  { token: "text-h2", className: "font-display text-h2 font-semibold", sample: "The Vision Behind the Press" },
  { token: "text-h3", className: "font-display text-h3 font-semibold", sample: "Selected Stage Credits" },
  { token: "text-lead", className: "text-lead text-bone", sample: "Educator, master of stagecraft, and author of ten original works." },
  { token: "label", className: "label text-gold", sample: "The Ed Stauffer Legacy Editions" },
];

const coverSlugs = ["the-magician", "your-soul-to-keep", "the-butchers-helper", "my-ex"];

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-smoke py-16">
      <h2 id={id} className="label mb-10 text-ash">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function StyleguidePage() {
  return (
    <div className="grain">
      <div className="mx-auto max-w-site px-gutter pb-section pt-36">
        <SectionHeading
          as="h1"
          eyebrow="Phase 0"
          title="Styleguide"
          lede="Shared tokens and components for The Literary Legacy of Ed Stauffer. Every page is built from these."
        />

        <div className="mt-16">
          <Block id="sg-colour" title="Colour">
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {palette.map((swatch) => {
                const against = swatch.on ?? INK;
                const ratio = contrast(swatch.hex, against);
                return (
                  <li key={swatch.name} className="overflow-hidden rounded-[2px] border border-smoke bg-stage">
                    <div className="h-20" style={{ backgroundColor: swatch.hex }} />
                    <div className="p-4">
                      <p className="label text-bone">{swatch.name}</p>
                      <p className="mt-1 text-small text-ash">{swatch.hex}</p>
                      <p className="mt-2 text-small text-ash">{swatch.use}</p>
                      <p className="mt-2 text-small text-ash">
                        {ratio.toFixed(1)}:1 on {against === INK ? "ink" : "parchment"}
                        {ratio >= 4.5 ? " · AA" : ratio >= 3 ? " · AA large only" : ""}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Block>

          <Block id="sg-type" title="Typography">
            <dl className="space-y-10">
              {typeScale.map((row) => (
                <div key={row.token} className="grid gap-2 md:grid-cols-[10rem_1fr] md:items-baseline md:gap-8">
                  <dt className="text-small text-ash">{row.token}</dt>
                  <dd className={row.className}>{row.sample}</dd>
                </div>
              ))}
              <div className="grid gap-2 md:grid-cols-[10rem_1fr] md:gap-8">
                <dt className="text-small text-ash">body · prose-stage</dt>
                <dd className="prose-stage">
                  <p>
                    Body copy is set in Source Serif 4 at 17–18px with a 1.65 line height, capped at about 68
                    characters per line. It is always left-aligned: justified text creates rivers of white space and
                    is never used on this site.
                  </p>
                  <p className="text-ash">
                    Muted copy uses <em>ash</em>. Links and accents take the gold key light.
                  </p>
                </dd>
              </div>
            </dl>
          </Block>

          <Block id="sg-buttons" title="Buttons">
            <div className="flex flex-wrap items-center gap-4">
              <Button href="/styleguide" size="lg">
                Explore the Books
              </Button>
              <Button href="/styleguide" variant="outline" size="lg">
                Read Ed&rsquo;s Story
              </Button>
              <Button href="/styleguide" variant="ghost" size="lg">
                View all titles
              </Button>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button>Solid</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button disabled>Disabled</Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 bg-parchment p-8">
              <Button tone="light">On parchment</Button>
              <Button tone="light" variant="outline">
                Outline
              </Button>
              <Button tone="light" variant="ghost">
                Ghost
              </Button>
            </div>
          </Block>

          <Block id="sg-heading" title="SectionHeading">
            <div className="grid gap-12 lg:grid-cols-2">
              <SectionHeading
                eyebrow="The Repertoire"
                title="Ten novels, one light left burning"
                lede="Left-aligned, for sections with supporting copy."
              />
              <SectionHeading align="center" eyebrow="About Ed" title="From the stage to the page" />
            </div>
            <div className="mt-12 bg-parchment p-8 md:p-12">
              <SectionHeading
                tone="light"
                eyebrow="Publishing Vision"
                title="The Vision Behind the Press"
                lede="The light tone, for parchment sections."
              />
            </div>
          </Block>

          <Block id="sg-cover" title="BookCover3D">
            <p className="mb-10 max-w-prose text-small text-ash">
              Move the pointer across a cover. Static on touch devices and when reduced motion is requested. The last
              cover shows the neutral placeholder used when an image file is missing.
            </p>
            <div className="spotlight grid grid-cols-2 gap-x-8 gap-y-12 rounded-[2px] p-6 md:grid-cols-4 md:p-12">
              {coverSlugs.map((slug, index) => {
                const book = getBook(slug);
                if (!book) return null;
                const cover = getAsset(book.cover);
                return (
                  <Reveal key={slug} delay={index * 0.1}>
                    <BookCover3D
                      src={cover?.src}
                      blurDataURL={cover?.blurDataURL}
                      alt={coverAlt(book)}
                      title={book.title}
                      sizes="(min-width: 768px) 22vw, 45vw"
                    />
                    <p className="label mt-5 text-gold">{book.genre}</p>
                    <p className="mt-1 font-display text-h3 font-semibold">{book.title}</p>
                  </Reveal>
                );
              })}
            </div>
          </Block>

          <Block id="sg-texture" title="Texture & light">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="grain spotlight flex h-64 items-center justify-center border border-smoke">
                <p className="label text-ash">.spotlight + .grain</p>
              </div>
              <div className="flex h-64 flex-col items-center justify-center gap-6 border border-smoke bg-stage px-8">
                <hr className="hairline" />
                <p className="label text-ash">.hairline</p>
                <hr className="hairline" />
              </div>
            </div>
          </Block>

          <Block id="sg-motifs" title="Seal, ghost light & social links">
            <div className="flex flex-wrap items-center gap-12">
              <LegacySeal size={176} />
              <GhostLight size={140} />
              <SocialLinks />
            </div>
          </Block>

          <Block id="sg-hero" title="PageHero">
            <div className="space-y-6">
              <PageHero
                eyebrow="Smoke backdrop"
                title="The Repertoire"
                lede="The ink-wash idea from the mockup, softened into atmosphere."
                backdrop="smoke"
                className="border border-smoke"
              />
              <PageHero
                eyebrow="Spotlight backdrop"
                title="About Ed"
                lede="Educator, master of stagecraft, and author of ten original works."
                align="left"
                className="border border-smoke"
              />
            </div>
          </Block>

          <Block id="sg-reveal" title="Reveal">
            <div className="grid gap-6 md:grid-cols-3">
              {["Cue one", "Cue two", "Cue three"].map((cue, index) => (
                <Reveal key={cue} delay={index * 0.12}>
                  <div className="border border-smoke bg-stage p-8">
                    <p className="label text-gold">{cue}</p>
                    <p className="mt-3 text-small text-ash">Fades up and into focus, staggered like lighting cues.</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Block>
        </div>
      </div>
    </div>
  );
}
