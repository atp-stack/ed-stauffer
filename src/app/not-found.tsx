import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { GhostLight } from "@/components/GhostLight";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-svh flex-col items-center justify-center px-gutter pb-24 pt-36 text-center">
      <GhostLight size={168} />
      <p className="label mt-12 text-gold">404 &middot; Page not found</p>
      <h1 className="mt-5 text-h1 text-bone">The theatre is dark tonight.</h1>
      <p className="mt-6 max-w-[46ch] text-lead text-ash">
        The page you were looking for isn&rsquo;t on the bill. The ghost light is still burning, though, and the
        stories are close by.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Button href="/" size="lg">
          Return Home
        </Button>
        <Button href="/books" variant="outline" size="lg">
          Explore the Books
        </Button>
      </div>
    </section>
  );
}
