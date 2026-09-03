type RateLimitEntry = {
  count: number;
  resetAt: number;
};

// In-memory store. This resets whenever the serverless function instance
// restarts or scales to a new instance, and is NOT shared across multiple
// concurrent instances on platforms like Vercel. For a low-traffic personal
// portfolio contact form, this is a reasonable, dependency-free first line
// of defense against basic spam/abuse. If this site starts receiving
// meaningful traffic or targeted abuse, upgrade to a shared store such as
// Upstash Redis (`@upstash/ratelimit`) so limits are enforced consistently
// across all instances.
const store = new Map<string, RateLimitEntry>();

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5; // 5 submissions per window, per identifier

export type RateLimitResult = {
  success: boolean;
  remaining: number;
  resetAt: number;
};

export function checkRateLimit(identifier: string): RateLimitResult {
  const now = Date.now();
  const entry = store.get(identifier);

  if (!entry || now >= entry.resetAt) {
    const resetAt = now + WINDOW_MS;
    store.set(identifier, { count: 1, resetAt });
    return { success: true, remaining: MAX_REQUESTS - 1, resetAt };
  }

  if (entry.count >= MAX_REQUESTS) {
    return { success: false, remaining: 0, resetAt: entry.resetAt };
  }

  entry.count += 1;
  store.set(identifier, entry);
  return { success: true, remaining: MAX_REQUESTS - entry.count, resetAt: entry.resetAt };
}