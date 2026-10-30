import { validateContact, type ContactValues } from "@/lib/contact";
import { isRateLimited } from "@/lib/rate-limit";
import { site } from "@/data/site";

function field(body: Record<string, unknown>, key: string): string {
  return typeof body[key] === "string" ? body[key] : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Report success and send nothing.
  if (field(body, "company")) return Response.json({ ok: true });

  if (isRateLimited(request, "contact")) return Response.json({ error: "rate-limited" }, { status: 429 });

  const values: ContactValues = {
    name: field(body, "name").replace(/[\r\n]+/g, " ").trim(),
    email: field(body, "email").trim(),
    subject: field(body, "subject"),
    message: field(body, "message").trim(),
  };
  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) return Response.json({ errors }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) return Response.json({ fallback: true }, { status: 503 });

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: process.env.CONTACT_TO_EMAIL || site.contact.email,
      reply_to: values.email,
      subject: `[Ed Stauffer site] ${values.subject} — ${values.name}`,
      text: `From: ${values.name} <${values.email}>\nSubject: ${values.subject}\n\n${values.message}`,
    }),
  }).catch(() => null);

  if (!response?.ok) {
    console.error("Contact email failed", response?.status);
    return Response.json({ fallback: true }, { status: 502 });
  }
  return Response.json({ ok: true });
}
