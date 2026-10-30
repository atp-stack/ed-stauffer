// Basic per-IP rate limiting. Counts live in memory, so each serverless
// instance keeps its own and a cold start resets them: this slows down casual
// abuse rather than enforcing a hard limit.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

const hits = new Map<string, { count: number; resetAt: number }>();

function clientIp(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
}

/** Returns true when this request is over the limit. Pass a scope so the
 *  contact form and the newsletter are counted separately. */
export function isRateLimited(request: Request, scope: string): boolean {
  const now = Date.now();
  for (const [key, entry] of hits) {
    if (entry.resetAt <= now) hits.delete(key);
  }

  const key = `${scope}:${clientIp(request)}`;
  const entry = hits.get(key);
  if (!entry) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS;
}
