import assert from "node:assert/strict";
import test from "node:test";
import { pathToFileURL } from "node:url";
import path from "node:path";

const labDir = path.dirname(new URL(import.meta.url).pathname);
const implPath = process.env.LAB_IMPL_PATH || path.join(labDir, "starter.mjs");
const mod = await import(pathToFileURL(implPath).href);

test("concurrent duplicate webhooks write to DB exactly once", async () => {
  let dbWrites = 0;
  const proc = new mod.WebhookProcessor({
    maxCacheSize: 50,
    saveToDb: async (evt) => {
      await new Promise((r) => setTimeout(r, 25));
      dbWrites += 1;
      return { stored: evt.eventId };
    },
  });

  const evt = { eventId: "evt_123", payload: { amount: 99 } };
  const results = await Promise.all([proc.handle(evt), proc.handle(evt), proc.handle(evt)]);
  assert.equal(dbWrites, 1, "Must save exactly once despite concurrent duplicates");
  assert.equal(results.filter((r) => r.duplicate).length, 2);
  assert.equal(results.filter((r) => !r.duplicate).length, 1);

  // Subsequent retry after completion is still deduped.
  const again = await proc.handle(evt);
  assert.equal(again.duplicate, true);
  assert.equal(dbWrites, 1);
});

test("LRU cache stays bounded at maxCacheSize (no memory leak)", async () => {
  const proc = new mod.WebhookProcessor({
    maxCacheSize: 3,
    saveToDb: async (evt) => ({ stored: evt.eventId }),
  });
  await proc.handle({ eventId: "e1" });
  await proc.handle({ eventId: "e2" });
  await proc.handle({ eventId: "e3" });
  // Touch e1 so e2 becomes least recently used
  const hit = await proc.handle({ eventId: "e1" });
  assert.equal(hit.duplicate, true);
  await proc.handle({ eventId: "e4" });
  assert.ok(proc.seen.size <= 3, `Cache grew beyond bound: ${proc.seen.size}`);
  // e2 should have been evicted while e1 remains
  const e2Again = await proc.handle({ eventId: "e2" });
  assert.equal(e2Again.duplicate, false);
});

test("callWithRetry applies exponential backoff and respects maxRetries", async () => {
  const delays = [];
  let tries = 0;
  const val = await mod.callWithRetry(
    async () => {
      tries += 1;
      if (tries < 3) throw new Error("503");
      return "ok";
    },
    { maxRetries: 3, baseDelayMs: 10, sleepFn: async (ms) => delays.push(ms) }
  );
  assert.equal(val, "ok");
  assert.deepEqual(delays, [10, 20]);

  await assert.rejects(() =>
    mod.callWithRetry(
      async () => {
        throw new Error("always fail");
      },
      { maxRetries: 2, baseDelayMs: 5, sleepFn: async () => {} }
    )
  );
});
