"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/components/Button";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { SUBJECTS, validateContact, type ContactErrors, type ContactValues } from "@/lib/contact";

type Status = "idle" | "sending" | "sent" | "fallback" | "rate-limited";

const EMPTY: ContactValues = { name: "", email: "", subject: "", message: "" };

const inputClass =
  "mt-2 block w-full rounded-[2px] border bg-stage px-4 py-3 text-bone transition-colors duration-300 ease-stage placeholder:text-ash hover:border-gold/60";

export function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  function onChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const name = event.target.name as keyof ContactValues;
    setValues((current) => ({ ...current, [name]: event.target.value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company: honeypot }),
      });
      if (response.ok) {
        setStatus("sent");
      } else if (response.status === 400) {
        const data = await response.json();
        setErrors(data.errors ?? {});
        setStatus("idle");
      } else {
        setStatus(response.status === 429 ? "rate-limited" : "fallback");
      }
    } catch {
      setStatus("fallback");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="border border-gold/50 bg-stage p-8 md:p-10">
        <p className="font-display text-h3 font-semibold text-bone">Your message has been received — thank you.</p>
      </div>
    );
  }

  function describe(name: keyof ContactValues) {
    return errors[name] ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {};
  }

  function fieldClass(name: keyof ContactValues) {
    return cn(inputClass, errors[name] ? "border-ember" : "border-smoke");
  }

  function errorText(name: keyof ContactValues) {
    return (
      errors[name] && (
        <p id={`${name}-error`} className="mt-2 text-small text-[#E9967A]">
          {errors[name]}
        </p>
      )
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label text-ash">
            Name
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required value={values.name} onChange={onChange} className={fieldClass("name")} {...describe("name")} />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="email" className="label text-ash">
            Email
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required value={values.email} onChange={onChange} className={fieldClass("email")} {...describe("email")} />
          {errorText("email")}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="label text-ash">
          Subject
        </label>
        <select id="subject" name="subject" required value={values.subject} onChange={onChange} className={fieldClass("subject")} {...describe("subject")}>
          <option value="" disabled>
            Choose a subject
          </option>
          {SUBJECTS.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
        {errorText("subject")}
      </div>

      <div>
        <label htmlFor="message" className="label text-ash">
          Message
        </label>
        <textarea id="message" name="message" rows={7} required value={values.message} onChange={onChange} className={fieldClass("message")} {...describe("message")} />
        {errorText("message")}
      </div>

      {/* Honeypot: hidden from people, filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
      </div>

      {status === "fallback" && (
        <p role="alert" className="border-l border-gold/70 pl-5 text-bone">
          The form can&rsquo;t send messages right now, so please email us at{" "}
          <a href={`mailto:${site.contact.email}`} className="text-gold underline underline-offset-4 hover:text-gold-soft">
            {site.contact.email}
          </a>
          . Your message is still in the form above if you&rsquo;d like to copy it.
        </p>
      )}
      {status === "rate-limited" && (
        <p role="alert" className="border-l border-gold/70 pl-5 text-bone">
          That&rsquo;s a few messages in a short time. Please wait a few minutes and try again.
        </p>
      )}

      <Button type="submit" size="lg" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
