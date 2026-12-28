#ifndef R03_IRQ_DEBOUNCE_COUNTER_H
#define R03_IRQ_DEBOUNCE_COUNTER_H

#include <stdbool.h>
#include <stdint.h>

typedef struct {
    bool stable_state;
    bool raw_state;
    uint32_t last_change_ms;
    uint32_t debounce_ms;
    uint32_t rise_count;
    uint32_t fall_count;
} Debouncer;

/*
 * Initialize the debouncer with the starting pin level, required stable
 * window debounce_ms, and current tick timestamp now_ms.
 * Both stable_state and raw_state start at initial_level; counters start at 0.
 * Do nothing if db is NULL.
 */
void debouncer_init(
    Debouncer *db,
    bool initial_level,
    uint32_t debounce_ms,
    uint32_t now_ms
) {
    (void)db;
    (void)initial_level;
    (void)debounce_ms;
    (void)now_ms;
    /* TODO: initialize all fields. */
}

/*
 * Feed one non-blocking sample (raw_level) sampled at tick now_ms.
 *
 * Rules:
 * 1. If raw_level differs from db->raw_state, record raw_state = raw_level
 *    and restart the settle timer (last_change_ms = now_ms).
 * 2. If db->raw_state differs from db->stable_state and wrap-safe elapsed
 *    time (uint32_t)(now_ms - db->last_change_ms) >= db->debounce_ms,
 *    commit stable_state = db->raw_state, increment rise_count (if true)
 *    or fall_count (if false), and return true.
 * 3. Otherwise return false.
 *
 * Return false if db is NULL.
 */
bool debouncer_update(Debouncer *db, bool raw_level, uint32_t now_ms) {
    (void)db;
    (void)raw_level;
    (void)now_ms;
    /* TODO: implement wrap-safe non-blocking debounce and edge counting. */
    return false;
}

bool debouncer_state(const Debouncer *db) {
    (void)db;
    /* TODO: return stable_state or false if db is NULL. */
    return false;
}

uint32_t debouncer_rise_count(const Debouncer *db) {
    (void)db;
    /* TODO: return rise_count or 0 if db is NULL. */
    return 0u;
}

uint32_t debouncer_fall_count(const Debouncer *db) {
    (void)db;
    /* TODO: return fall_count or 0 if db is NULL. */
    return 0u;
}

void debouncer_reset_counts(Debouncer *db) {
    (void)db;
    /* TODO: zero rise_count and fall_count while preserving state. */
}

#endif /* R03_IRQ_DEBOUNCE_COUNTER_H */
