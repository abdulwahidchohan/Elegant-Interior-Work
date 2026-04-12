type Bucket = {
  count: number;
  resetAt: number;
};

type RateLimitStore = Map<string, Bucket>;

const globalForRateLimit = globalThis as unknown as {
  __elegantRateLimitStore?: RateLimitStore;
};

function getStore(): RateLimitStore {
  if (!globalForRateLimit.__elegantRateLimitStore) {
    globalForRateLimit.__elegantRateLimitStore = new Map<string, Bucket>();
  }
  return globalForRateLimit.__elegantRateLimitStore;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }

  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }

  const cfIp = request.headers.get("cf-connecting-ip");
  if (cfIp) {
    return cfIp.trim();
  }

  return "unknown";
}

export function checkRateLimit(input: {
  key: string;
  limit: number;
  windowMs: number;
}): { allowed: boolean; retryAfterMs: number } {
  const store = getStore();
  const now = Date.now();
  const existing = store.get(input.key);

  if (!existing || existing.resetAt <= now) {
    store.set(input.key, {
      count: 1,
      resetAt: now + input.windowMs,
    });
    return { allowed: true, retryAfterMs: 0 };
  }

  if (existing.count >= input.limit) {
    return {
      allowed: false,
      retryAfterMs: Math.max(0, existing.resetAt - now),
    };
  }

  existing.count += 1;
  store.set(input.key, existing);

  return { allowed: true, retryAfterMs: 0 };
}
