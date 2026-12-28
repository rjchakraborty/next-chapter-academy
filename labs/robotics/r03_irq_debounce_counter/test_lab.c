#include <stdio.h>

#include "starter.c"

static int g_passed = 0;
static int g_failed = 0;

static void report(const char *name, bool ok) {
    if (ok) {
        printf("PASS: %s\n", name);
        g_passed += 1;
    } else {
        printf("FAIL: %s\n", name);
        g_failed += 1;
    }
}

static void test_init_sets_baseline_and_zero_counts(void) {
    Debouncer db = { false, false, 999u, 999u, 77u, 88u };
    debouncer_init(&db, true, 20u, 100u);

    bool ok = debouncer_state(&db) &&
              (db.raw_state == true) &&
              (db.debounce_ms == 20u) &&
              (db.last_change_ms == 100u) &&
              (debouncer_rise_count(&db) == 0u) &&
              (debouncer_fall_count(&db) == 0u);
    report("init_sets_baseline_and_zero_counts", ok);
}

static void test_short_glitch_ignored(void) {
    Debouncer db = {0};
    debouncer_init(&db, false, 20u, 0u);

    bool changed = false;
    changed |= debouncer_update(&db, true, 5u);
    changed |= debouncer_update(&db, true, 20u);
    changed |= debouncer_update(&db, false, 24u);
    changed |= debouncer_update(&db, false, 100u);

    bool ok = !changed &&
              !debouncer_state(&db) &&
              (debouncer_rise_count(&db) == 0u) &&
              (debouncer_fall_count(&db) == 0u);
    report("short_glitch_ignored", ok);
}

static void test_clean_rising_edge_commits_at_threshold(void) {
    Debouncer db = {0};
    debouncer_init(&db, false, 15u, 10u);

    bool c1 = debouncer_update(&db, true, 20u);
    bool c2 = debouncer_update(&db, true, 34u);
    bool c3 = debouncer_update(&db, true, 35u);
    bool c4 = debouncer_update(&db, true, 50u);

    bool ok = !c1 && !c2 && c3 && !c4 &&
              debouncer_state(&db) &&
              (debouncer_rise_count(&db) == 1u) &&
              (debouncer_fall_count(&db) == 0u);
    report("clean_rising_edge_commits_at_threshold", ok);
}

static void test_noisy_press_and_release_counts_one_cycle(void) {
    Debouncer db = {0};
    debouncer_init(&db, false, 10u, 0u);

    bool ok = !debouncer_update(&db, true, 1u) &&
              !debouncer_update(&db, false, 4u) &&
              !debouncer_update(&db, true, 7u) &&
              !debouncer_update(&db, false, 12u) &&
              !debouncer_update(&db, true, 15u) &&
              !debouncer_update(&db, true, 24u) &&
              debouncer_update(&db, true, 25u) &&
              debouncer_state(&db);

    ok = ok && !debouncer_update(&db, false, 40u) &&
         !debouncer_update(&db, true, 45u) &&
         !debouncer_update(&db, false, 48u) &&
         !debouncer_update(&db, false, 57u) &&
         debouncer_update(&db, false, 58u) &&
         !debouncer_state(&db) &&
         (debouncer_rise_count(&db) == 1u) &&
         (debouncer_fall_count(&db) == 1u);

    report("noisy_press_and_release_counts_one_cycle", ok);
}

static void test_uint32_tick_wraparound(void) {
    Debouncer db = {0};
    debouncer_init(&db, false, 20u, 0xFFFFFFF0u);

    bool c1 = debouncer_update(&db, true, 0xFFFFFFF8u);
    bool c2 = debouncer_update(&db, true, 0x0000000Bu);
    bool c3 = debouncer_update(&db, true, 0x0000000Cu);

    bool ok = !c1 && !c2 && c3 &&
              debouncer_state(&db) &&
              (debouncer_rise_count(&db) == 1u);
    report("uint32_tick_wraparound", ok);
}

static void test_zero_debounce_commits_immediately(void) {
    Debouncer db = {0};
    debouncer_init(&db, false, 0u, 50u);

    bool c1 = debouncer_update(&db, true, 50u);
    bool c2 = debouncer_update(&db, false, 50u);

    bool ok = c1 && c2 &&
              !debouncer_state(&db) &&
              (debouncer_rise_count(&db) == 1u) &&
              (debouncer_fall_count(&db) == 1u);
    report("zero_debounce_commits_immediately", ok);
}

static void test_reset_counts_and_null_safety(void) {
    Debouncer db = {0};
    debouncer_init(&db, false, 5u, 0u);
    (void)debouncer_update(&db, true, 0u);
    (void)debouncer_update(&db, true, 5u);
    debouncer_reset_counts(&db);

    debouncer_init(NULL, true, 5u, 0u);
    debouncer_reset_counts(NULL);

    bool ok = debouncer_state(&db) &&
              (debouncer_rise_count(&db) == 0u) &&
              (debouncer_fall_count(&db) == 0u) &&
              !debouncer_update(NULL, true, 10u) &&
              !debouncer_state(NULL) &&
              (debouncer_rise_count(NULL) == 0u) &&
              (debouncer_fall_count(NULL) == 0u);
    report("reset_counts_and_null_safety", ok);
}

int main(void) {
    test_init_sets_baseline_and_zero_counts();
    test_short_glitch_ignored();
    test_clean_rising_edge_commits_at_threshold();
    test_noisy_press_and_release_counts_one_cycle();
    test_uint32_tick_wraparound();
    test_zero_debounce_commits_immediately();
    test_reset_counts_and_null_safety();
    printf("RESULT: passed=%d failed=%d\n", g_passed, g_failed);
    return (g_failed == 0) ? 0 : 1;
}
