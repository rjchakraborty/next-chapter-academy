#ifndef R04_RTOS_RING_BUFFER_H
#define R04_RTOS_RING_BUFFER_H

#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

typedef enum {
    RB_POLICY_DROP_NEW = 0,
    RB_POLICY_OVERWRITE_OLDEST = 1
} RingPolicy;

typedef struct {
    uint8_t *buf;
    size_t capacity;
    size_t head;
    size_t tail;
    size_t count;
    uint32_t dropped_count;
    uint32_t overwritten_count;
    RingPolicy policy;
} RingBuffer;

/*
 * Initialize a bounded ring buffer backed by caller-owned storage.
 * Return false if rb is NULL, storage is NULL, or capacity is 0.
 */
bool rb_init(
    RingBuffer *rb,
    uint8_t *storage,
    size_t capacity,
    RingPolicy policy
) {
    (void)rb;
    (void)storage;
    (void)capacity;
    (void)policy;
    /* TODO: validate arguments and initialize fields. */
    return false;
}

bool rb_is_empty(const RingBuffer *rb) {
    (void)rb;
    /* TODO: return true if rb is NULL or count == 0. */
    return false;
}

bool rb_is_full(const RingBuffer *rb) {
    (void)rb;
    /* TODO: return true if rb is non-NULL and count == capacity. */
    return false;
}

size_t rb_count(const RingBuffer *rb) {
    (void)rb;
    /* TODO: return current stored byte count or 0 if rb is NULL. */
    return 0u;
}

/*
 * Push one byte into the ring buffer.
 * - If full and RB_POLICY_DROP_NEW: increment dropped_count, keep existing
 *   bytes unchanged, and return false.
 * - If full and RB_POLICY_OVERWRITE_OLDEST: replace the oldest byte, advance
 *   both head and tail modulo capacity, increment overwritten_count, return true.
 * - If not full: write at head, advance head modulo capacity, increment count,
 *   and return true.
 * Return false if rb is NULL or rb->buf is NULL or rb->capacity == 0.
 */
bool rb_push(RingBuffer *rb, uint8_t byte) {
    (void)rb;
    (void)byte;
    /* TODO: implement push for both policies. */
    return false;
}

/*
 * Pop the oldest byte into *out. Return false if rb or out is NULL or empty.
 */
bool rb_pop(RingBuffer *rb, uint8_t *out) {
    (void)rb;
    (void)out;
    /* TODO: read from tail, advance tail modulo capacity, decrement count. */
    return false;
}

/*
 * Peek at the oldest byte without removing it. Return false if empty or NULL.
 */
bool rb_peek(const RingBuffer *rb, uint8_t *out) {
    (void)rb;
    (void)out;
    /* TODO: copy buf[tail] to *out without advancing tail or count. */
    return false;
}

/*
 * Flush all queued bytes (head = tail = count = 0).
 * Leave dropped_count and overwritten_count intact for diagnostics.
 */
void rb_clear(RingBuffer *rb) {
    (void)rb;
    /* TODO: flush indices and count with NULL guard. */
}

#endif /* R04_RTOS_RING_BUFFER_H */
