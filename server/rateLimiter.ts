interface RateLimitBucket {
  timestamps: number[];
}

export class SlidingWindowRateLimiter {
  private buckets = new Map<string, RateLimitBucket>();
  private readonly maxRequests: number;
  private readonly windowMs: number;
  private readonly maxKeys: number;

  constructor(maxRequests: number, windowMs: number, maxKeys = 2000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
    this.maxKeys = maxKeys;
  }

  check(key: string): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
    const now = Date.now();
    const cutoff = now - this.windowMs;
    const existing = this.buckets.get(key);
    const active = existing ? existing.timestamps.filter((t) => t > cutoff) : [];

    if (active.length >= this.maxRequests) {
      const oldest = active[0] || now;
      const retryAfterSeconds = Math.max(1, Math.ceil((oldest + this.windowMs - now) / 1000));
      this.buckets.set(key, { timestamps: active });
      return { allowed: false, remaining: 0, retryAfterSeconds };
    }

    active.push(now);
    if (this.buckets.has(key)) {
      this.buckets.delete(key);
    }
    this.buckets.set(key, { timestamps: active });

    // Bound memory growth
    while (this.buckets.size > this.maxKeys) {
      const oldestKey = this.buckets.keys().next().value;
      if (!oldestKey) break;
      this.buckets.delete(oldestKey);
    }

    return {
      allowed: true,
      remaining: Math.max(0, this.maxRequests - active.length),
      retryAfterSeconds: 0,
    };
  }
}

export function getClientIpKey(req: { ip?: string; headers?: Record<string, string | string[] | undefined>; socket?: { remoteAddress?: string } }): string {
  const fwd = req.headers?.['x-forwarded-for'];
  const rawFwd = Array.isArray(fwd) ? fwd[0] : fwd;
  const candidate = (typeof rawFwd === 'string' && rawFwd.split(',')[0]?.trim()) || req.ip || req.socket?.remoteAddress || 'unknown';
  return candidate.replace(/[^a-zA-Z0-9.:_-]/g, '').slice(0, 64) || 'unknown';
}
