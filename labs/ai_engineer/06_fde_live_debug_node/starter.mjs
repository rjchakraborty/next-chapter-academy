/**
 * Lab 06: FDE Live Debugging (Node.js) — Webhook Idempotency, LRU Bound & Backoff.
 *
 * BUGGY CUSTOMER CODE:
 * 1) Race condition: two concurrent webhooks with the same eventId both pass `seen.has(id)`
 *    before the async `saveToDb()` finishes -> duplicate DB rows!
 * 2) Memory leak: `seen` Map grows forever -> OOM crash every 4 hours!
 * 3) Flaky retry: `callWithRetry` retries immediately with zero backoff and no max cap guard!
 *
 * Fix all three by hand. Run grader:
 *   pytest -q test_lab.py # 06_fde_live_debug_node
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
    throw new Error("TODO: fix concurrent idempotency race + LRU cache bound by hand");
  }
}

export async function callWithRetry(fn, { maxRetries = 3, baseDelayMs = 20, sleepFn } = {}) {
  // BUG 3: implement exponential backoff (baseDelayMs * 2^attempt) with injectable sleepFn.
  // Re-throw the final error if all attempts fail.
  throw new Error("TODO: implement exponential backoff retry by hand");
}
