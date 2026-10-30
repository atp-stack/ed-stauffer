import { isEmail } from "@/lib/contact";
import { isRateLimited } from "@/lib/rate-limit";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Report success and store nothing.
  if (body.company) return Response.json({ ok: true });

  if (isRateLimited(request, "newsletter")) return Response.json({ error: "rate-limited" }, { status: 429 });

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!isEmail(email)) return Response.json({ error: "email" }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return Response.json({ fallback: true }, { status: 503 });

  const response = await fetch("https://api.resend.com/contacts", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ email, unsubscribed: false }),
  }).catch(() => null);

  // 409: already on the list, which is what the visitor wanted.
  if (!response?.ok && response?.status !== 409) {
    console.error("Newsletter signup failed", response?.status);
    return Response.json({ fallback: true }, { status: 502 });
  }
  return Response.json({ ok: true });
}
