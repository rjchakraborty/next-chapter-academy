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

static void test_init_validation_and_empty_state(void) {
    uint8_t storage[4] = {0};
    RingBuffer rb = {0};

    bool ok = !rb_init(NULL, storage, 4u, RB_POLICY_DROP_NEW) &&
              !rb_init(&rb, NULL, 4u, RB_POLICY_DROP_NEW) &&
              !rb_init(&rb, storage, 0u, RB_POLICY_DROP_NEW) &&
              rb_init(&rb, storage, 4u, RB_POLICY_DROP_NEW) &&
              rb_is_empty(&rb) &&
              !rb_is_full(&rb) &&
              (rb_count(&rb) == 0u);
    report("init_validation_and_empty_state", ok);
}

static void test_fifo_push_pop_and_peek(void) {
    uint8_t storage[4] = {0};
    RingBuffer rb = {0};
    bool ok = rb_init(&rb, storage, 4u, RB_POLICY_DROP_NEW);

    ok = ok && rb_push(&rb, 10u) && rb_push(&rb, 20u) && rb_push(&rb, 30u);
    uint8_t val = 0u;
    ok = ok && rb_peek(&rb, &val) && (val == 10u) && (rb_count(&rb) == 3u);
    ok = ok && rb_pop(&rb, &val) && (val == 10u);
    ok = ok && rb_pop(&rb, &val) && (val == 20u);
    ok = ok && rb_pop(&rb, &val) && (val == 30u);
    ok = ok && rb_is_empty(&rb) && !rb_pop(&rb, &val);
    report("fifo_push_pop_and_peek", ok);
}

static void test_wraparound_index_continuity(void) {
    uint8_t storage[3] = {0};
    RingBuffer rb = {0};
    bool ok = rb_init(&rb, storage, 3u, RB_POLICY_DROP_NEW);
    uint8_t val = 0u;

    for (uint8_t i = 1u; i <= 12u; ++i) {
        ok = ok && rb_push(&rb, i);
        if (i >= 2u) {
            ok = ok && rb_pop(&rb, &val) && (val == (uint8_t)(i - 1u));
        }
    }
    ok = ok && (rb_count(&rb) == 1u) && rb_pop(&rb, &val) && (val == 12u);
    report("wraparound_index_continuity", ok);
}

static void test_drop_new_policy_preserves_oldest(void) {
    uint8_t storage[3] = {0};
    RingBuffer rb = {0};
    bool ok = rb_init(&rb, storage, 3u, RB_POLICY_DROP_NEW);

    ok = ok && rb_push(&rb, 1u) && rb_push(&rb, 2u) && rb_push(&rb, 3u);
    ok = ok && rb_is_full(&rb);
    ok = ok && !rb_push(&rb, 4u) && !rb_push(&rb, 5u);
    ok = ok && (rb.dropped_count == 2u) && (rb.overwritten_count == 0u);

    uint8_t a = 0u, b = 0u, c = 0u;
    ok = ok && rb_pop(&rb, &a) && rb_pop(&rb, &b) && rb_pop(&rb, &c);
    ok = ok && (a == 1u) && (b == 2u) && (c == 3u);
    report("drop_new_policy_preserves_oldest", ok);
}

static void test_overwrite_oldest_policy_keeps_newest(void) {
    uint8_t storage[3] = {0};
    RingBuffer rb = {0};
    bool ok = rb_init(&rb, storage, 3u, RB_POLICY_OVERWRITE_OLDEST);

    ok = ok && rb_push(&rb, 1u) && rb_push(&rb, 2u) && rb_push(&rb, 3u);
    ok = ok && rb_push(&rb, 4u) && rb_push(&rb, 5u);
    ok = ok && (rb_count(&rb) == 3u) &&
         (rb.overwritten_count == 2u) &&
         (rb.dropped_count == 0u);

    uint8_t a = 0u, b = 0u, c = 0u;
    ok = ok && rb_pop(&rb, &a) && rb_pop(&rb, &b) && rb_pop(&rb, &c);
    ok = ok && (a == 3u) && (b == 4u) && (c == 5u);
    report("overwrite_oldest_policy_keeps_newest", ok);
}

static void test_capacity_one_edge_case(void) {
    uint8_t s1[1] = {0}, s2[1] = {0};
    RingBuffer drop_rb = {0}, ov_rb = {0};
    uint8_t v = 0u;

    bool ok = rb_init(&drop_rb, s1, 1u, RB_POLICY_DROP_NEW) &&
              rb_push(&drop_rb, 7u) && !rb_push(&drop_rb, 9u) &&
              rb_pop(&drop_rb, &v) && (v == 7u) && (drop_rb.dropped_count == 1u);

    ok = ok && rb_init(&ov_rb, s2, 1u, RB_POLICY_OVERWRITE_OLDEST) &&
         rb_push(&ov_rb, 7u) && rb_push(&ov_rb, 9u) &&
         rb_pop(&ov_rb, &v) && (v == 9u) && (ov_rb.overwritten_count == 1u);

    report("capacity_one_edge_case", ok);
}

static void test_clear_and_null_safety(void) {
    uint8_t storage[2] = {0};
    RingBuffer rb = {0};
    uint8_t v = 0u;
    bool ok = rb_init(&rb, storage, 2u, RB_POLICY_DROP_NEW) &&
              rb_push(&rb, 1u) && rb_push(&rb, 2u) && !rb_push(&rb, 3u) &&
              rb_pop(&rb, &v);

    rb_clear(&rb);
    ok = ok && rb_is_empty(&rb) && (rb.dropped_count == 1u) && !rb_peek(&rb, &v);
    ok = ok && rb_push(&rb, 9u) && rb_pop(&rb, &v) && (v == 9u);

    rb_clear(NULL);
    ok = ok && rb_is_empty(NULL) && !rb_is_full(NULL) && (rb_count(NULL) == 0u) &&
         !rb_push(NULL, 1u) && !rb_pop(NULL, &v) && !rb_peek(NULL, &v) &&
         !rb_pop(&rb, NULL) && !rb_peek(&rb, NULL);

    report("clear_and_null_safety", ok);
}

int main(void) {
    test_init_validation_and_empty_state();
    test_fifo_push_pop_and_peek();
    test_wraparound_index_continuity();
    test_drop_new_policy_preserves_oldest();
    test_overwrite_oldest_policy_keeps_newest();
    test_capacity_one_edge_case();
    test_clear_and_null_safety();
    printf("RESULT: passed=%d failed=%d\n", g_passed, g_failed);
    return (g_failed == 0) ? 0 : 1;
}
