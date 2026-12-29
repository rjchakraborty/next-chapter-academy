/**
 * Lab 06: FDE Live Debugging (Node.js) — Webhook Idempotency, LRU Bound & Backoff.
 *
 * BUGGY CUSTOMER CODE:
 * 1) Race condition: two concurrent webhooks with the same eventId both pass `seen.has(id)`
 *    before the async `saveToDb()` finishes -> duplicate DB rows!
 * 2) Memory leak: `seen` Map grows forever -> eventual OOM crash!
 * 3) Flaky retry: `callWithRetry` retries immediately with zero backoff and no max cap guard!
 *
 * Fix all three by hand. Run grader:
 *   node --test test_lab.mjs
 */

export class WebhookProcessor {
  constructor({ saveToDb, maxCacheSize = 100 }) {
    this.saveToDb = saveToDb;
    this.maxCacheSize = maxCacheSize;
    this.seen = new Map();
    this.inFlight = new Map();
  }

  async handle(event) {
    // BUG 1 & 2: fix concurrent duplicate race AND bound cache to maxCacheSize (LRU eviction).
    // Resolve to an object with a boolean `duplicate`: false for the call that saved the event,
    // true for concurrent or later repeats of the same event.eventId.
    // A repeat counts as a use, so it makes that id the most recently used entry in `seen`.
    // If saveToDb rejects, do not remember the id: the sender must be able to retry.
    throw new Error("TODO: fix concurrent idempotency race + LRU cache bound by hand");
  }
}

export async function callWithRetry(fn, { maxRetries = 3, baseDelayMs = 20, sleepFn } = {}) {
  // BUG 3: implement exponential backoff (baseDelayMs * 2^attempt, attempt starting at 0) with
  // injectable sleepFn(ms). Use a setTimeout based sleep when sleepFn is not given.
  // maxRetries counts retries after the first call, so fn runs at most maxRetries + 1 times.
  // Re-throw the final error if all attempts fail.
  throw new Error("TODO: implement exponential backoff retry by hand");
}
