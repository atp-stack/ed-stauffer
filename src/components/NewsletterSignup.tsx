"use client";

import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { isEmail } from "@/lib/contact";

type Status = "idle" | "sending" | "sent" | "invalid" | "fallback" | "rate-limited";

interface NewsletterSignupProps {
  buttonLabel?: string;
  className?: string;
}

export function NewsletterSignup({ buttonLabel = "Join the list", className }: NewsletterSignupProps) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isEmail(email.trim())) {
      setStatus("invalid");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company: honeypot }),
      });
      if (response.ok) setStatus("sent");
      else if (response.status === 400) setStatus("invalid");
      else setStatus(response.status === 429 ? "rate-limited" : "fallback");
    } catch {
      setStatus("fallback");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className={cn("font-display text-lead italic text-gold-soft", className)}>
        You&rsquo;re on the list. Thank you.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={cn("relative w-full max-w-md", className)}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="min-w-0 flex-1">
          <label htmlFor={`${id}-email`} className="sr-only">
            Email address
          </label>
          <input
            id={`${id}-email`}
            type="email"
            autoComplete="email"
            placeholder="Your email address"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (status === "invalid") setStatus("idle");
            }}
            aria-invalid={status === "invalid" || undefined}
            aria-describedby={status === "invalid" ? `${id}-error` : undefined}
            className={cn(
              "block min-h-11 w-full rounded-[2px] border bg-stage px-4 py-3 text-left text-bone transition-colors duration-300 ease-stage placeholder:text-ash hover:border-gold/60",
              status === "invalid" ? "border-ember" : "border-smoke",
            )}
          />
        </div>
        <Button type="submit" disabled={status === "sending"} className="shrink-0">
          {status === "sending" ? "Joining…" : buttonLabel}
        </Button>
      </div>

      {/* Honeypot: hidden from people, filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-company`}>Company</label>
        <input id={`${id}-company`} type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
      </div>

      {status === "invalid" && (
        <p id={`${id}-error`} className="mt-2 text-left text-small text-[#E9967A]">
          Please enter a valid email address.
        </p>
      )}
      {status === "fallback" && (
        <p role="alert" className="mt-3 text-left text-small text-bone">
          Signups aren&rsquo;t available right now. Email{" "}
          <a href={`mailto:${site.contact.email}?subject=Legacy%20Editions%20updates`} className="text-gold underline underline-offset-4 hover:text-gold-soft">
            {site.contact.email}
          </a>{" "}
          and we&rsquo;ll add you.
        </p>
      )}
      {status === "rate-limited" && (
        <p role="alert" className="mt-3 text-left text-small text-bone">
          Please wait a few minutes and try again.
        </p>
      )}
    </form>
  );
}
