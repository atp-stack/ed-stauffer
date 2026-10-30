import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { ContactForm } from "@/components/ContactForm";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SocialLinks } from "@/components/SocialLinks";
import { site } from "@/data/site";

const description =
  "Contact us about The Ed Stauffer Legacy Editions: reader notes, media and press, book clubs and events, or rights and permissions.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: `Contact — ${site.name}`, description, url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We'd love to hear from you"
        lede="Readers, press, book clubs and rights enquiries are all welcome."
      />

      <section aria-label="Send a message" className="grain bg-ink py-section">
        <div className="mx-auto grid max-w-site gap-16 px-gutter lg:grid-cols-[1.4fr_0.8fr] lg:gap-24">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-10">
              <div>
                <h2 className="label mb-3 text-gold">Email</h2>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="break-words text-bone underline-offset-4 transition-colors hover:text-gold-soft hover:underline"
                >
                  {site.contact.email}
                </a>
              </div>
              <div>
                <h2 className="label mb-4 text-gold">Call</h2>
                <Button href={site.contact.phoneHref} variant="outline" aria-label={`Call ${site.contact.phone}`}>
                  {site.contact.phone}
                </Button>
              </div>
              <div>
                <h2 className="label mb-4 text-gold">Follow {site.publisher}</h2>
                <SocialLinks />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="newsletter"
        aria-labelledby="newsletter-title"
        className="grain spotlight scroll-mt-20 border-t border-smoke bg-ink py-section"
      >
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center px-gutter text-center">
          <p className="label mb-4 text-gold">Stay in the audience</p>
          <h2 id="newsletter-title" className="text-h2 text-bone">
            Be notified when the next Legacy Edition is released
          </h2>
          <NewsletterSignup className="mt-10" />
        </Reveal>
      </section>
    </>
  );
}
