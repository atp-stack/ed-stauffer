import Link from "next/link";
import { Button } from "@/components/Button";
import { GhostLight } from "@/components/GhostLight";
import { LegacySeal } from "@/components/LegacySeal";
import { SocialLinks } from "@/components/SocialLinks";
import { Wordmark } from "@/components/Wordmark";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="grain border-t border-smoke bg-ink">
      <div className="mx-auto max-w-site px-gutter pb-10 pt-section">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_0.7fr_1fr] lg:gap-16">
          <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center lg:flex-col lg:items-start">
            <LegacySeal size={128} className="shrink-0" />
            <div>
              <Wordmark className="w-64 sm:w-72" sizes="288px" />
              <p className="mt-5 max-w-[42ch] text-small text-ash">{site.sealText}</p>
            </div>
          </div>

          <nav aria-label="Footer">
            <h2 className="label mb-5 text-gold">Explore</h2>
            <ul className="space-y-1">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1.5 text-bone transition-colors duration-300 ease-stage hover:text-gold-soft"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="label mb-5 text-gold">The next Legacy Edition</h2>
            <p className="max-w-[40ch] text-small text-ash">
              Be notified when the next Legacy Edition is released.
            </p>
            {/* Replaced by <NewsletterSignup /> in Phase 5. */}
            <Button href="/contact#newsletter" variant="outline" className="mt-6">
              Join the list
            </Button>
            <h2 className="label mb-4 mt-10 text-gold">Follow {site.publisher}</h2>
            <SocialLinks />
          </div>
        </div>

        <hr className="hairline mt-16" />

        <div className="flex flex-col items-center gap-5 pt-10 text-center">
          <GhostLight size={72} />
          <p className="font-display text-lead italic text-bone">The stage is never fully dark.</p>
          <p className="text-small text-ash">
            &copy; {new Date().getFullYear()} {site.publisher}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
