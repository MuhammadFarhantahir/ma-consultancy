// In-memory login throttle. The admin/portal login is public, so without this
// an attacker can brute-force passwords at network speed.
//
// ponytail: per-process Map, resets on restart — correct for the single Node
// instance this app runs as (SQLite + local-disk uploads already assume one
// box). Move to a shared store (Redis) only if it ever runs multiple replicas.

const MAX_FAILS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 min lockout window

type Entry = { count: number; resetAt: number };
const fails = new Map<string, Entry>();

// Opportunistic sweep so the Map can't grow unbounded under a spray of unique
// keys — cheap, runs at most once a minute.
let lastSweep = 0;
function sweep(now: number) {
  if (now - lastSweep < 60_000) return;
  lastSweep = now;
  for (const [k, e] of fails) if (now > e.resetAt) fails.delete(k);
}

/** Milliseconds until `key` may try again, or 0 if it's currently allowed. */
export function loginBlockedMs(key: string, now = Date.now()): number {
  const e = fails.get(key);
  if (!e || now > e.resetAt) return 0;
  return e.count >= MAX_FAILS ? e.resetAt - now : 0;
}

export function recordLoginFail(key: string, now = Date.now()): void {
  sweep(now);
  const e = fails.get(key);
  if (!e || now > e.resetAt) fails.set(key, { count: 1, resetAt: now + WINDOW_MS });
  else e.count += 1;
}

export function recordLoginOk(key: string): void {
  fails.delete(key);
}

// ponytail: one runnable check for the lockout math.
export function __demo() {
  const assert = (c: boolean, m: string) => {
    if (!c) throw new Error("rate-limit demo failed: " + m);
  };
  const k = "1.2.3.4:a@b.co";
  const t0 = 1_000_000;
  assert(loginBlockedMs(k, t0) === 0, "fresh key allowed");
  for (let i = 0; i < MAX_FAILS; i++) recordLoginFail(k, t0);
  assert(loginBlockedMs(k, t0) > 0, "blocked after MAX_FAILS");
  assert(loginBlockedMs(k, t0 + WINDOW_MS + 1) === 0, "unblocked after window");
  recordLoginFail(k, t0 + WINDOW_MS + 2); // window expired → counter resets to 1
  assert(loginBlockedMs(k, t0 + WINDOW_MS + 2) === 0, "counter resets after window");
  recordLoginOk(k);
  assert(loginBlockedMs("other:x", t0) === 0, "unrelated key unaffected");
  return "ok";
}
