#ifndef R05_WATCHDOG_FAILSAFE_H
#define R05_WATCHDOG_FAILSAFE_H

#include <stdbool.h>
#include <stdint.h>

typedef enum {
    WD_OK = 0,
    WD_FAULT_TIMEOUT = 1,
    WD_FAULT_INVALID_CMD = 2,
    WD_FAULT_ESTOP = 3
} WatchdogFault;

typedef struct {
    bool armed;
    bool estop_active;
    bool fault_latched;
    WatchdogFault fault;
    uint32_t timeout_ms;
    uint32_t last_kick_ms;
    int16_t max_abs_cmd;
    int16_t output_cmd;
    uint32_t fault_count;
} WatchdogFailsafe;

/*
 * Initialize watchdog monitor in a disarmed, zero-output safe state.
 * Clamp negative max_abs_cmd values to 0.
 * Do nothing if wd is NULL.
 */
void wd_init(
    WatchdogFailsafe *wd,
    uint32_t timeout_ms,
    int16_t max_abs_cmd,
    uint32_t now_ms
) {
    (void)wd;
    (void)timeout_ms;
    (void)max_abs_cmd;
    (void)now_ms;
    /* TODO: initialize all fields safely. */
}

/*
 * Arm actuator output if wd is non-NULL, timeout_ms > 0, no E-stop is active,
 * and no fault is latched. Refreshes last_kick_ms to now_ms on success.
 */
bool wd_arm(WatchdogFailsafe *wd, uint32_t now_ms) {
    (void)wd;
    (void)now_ms;
    /* TODO: validate preconditions and arm. */
    return false;
}

/*
 * Record a heartbeat kick at now_ms.
 * Return false if wd is NULL or a fault is latched.
 */
bool wd_kick(WatchdogFailsafe *wd, uint32_t now_ms) {
    (void)wd;
    (void)now_ms;
    /* TODO: update last_kick_ms when healthy. */
    return false;
}

/*
 * Update physical E-stop input.
 * When active is true: always force armed = false and output_cmd = 0; if no
 * fault was previously latched, latch WD_FAULT_ESTOP and increment fault_count.
 * When active is false: clear estop_active only (do NOT auto-clear faults).
 */
void wd_set_estop(WatchdogFailsafe *wd, bool active) {
    (void)wd;
    (void)active;
    /* TODO: handle E-stop latch and release. */
}

/*
 * Poll watchdog deadline at tick now_ms (wrap-safe subtraction).
 * If armed and (uint32_t)(now_ms - last_kick_ms) >= timeout_ms, latch
 * WD_FAULT_TIMEOUT, disarm, zero output_cmd, increment fault_count, return false.
 * If already fault_latched, ensure output_cmd == 0 and return false.
 * Otherwise return true. Return false if wd is NULL.
 */
bool wd_poll(WatchdogFailsafe *wd, uint32_t now_ms) {
    (void)wd;
    (void)now_ms;
    /* TODO: enforce wrap-safe heartbeat deadline. */
    return false;
}

/*
 * Apply an actuator command at tick now_ms.
 * 1. Check wd_poll(wd, now_ms); if unhealthy, return false (output stays 0).
 * 2. If not armed or estop_active, keep output_cmd = 0 and return false.
 * 3. If cmd > max_abs_cmd or cmd < -max_abs_cmd (avoid abs() for INT16_MIN),
 *    latch WD_FAULT_INVALID_CMD, disarm, zero output_cmd, increment fault_count,
 *    and return false.
 * 4. Otherwise store output_cmd = cmd and return true.
 */
bool wd_command(WatchdogFailsafe *wd, int16_t cmd, uint32_t now_ms) {
    (void)wd;
    (void)cmd;
    (void)now_ms;
    /* TODO: validate deadline, arm state, and command bounds. */
    return false;
}

/*
 * Explicit operator recovery sequence.
 * Requires wd != NULL, ack_clear == true, and estop_active == false.
 * Clears fault_latched and resets fault to WD_OK, keeping armed = false and
 * output_cmd = 0 so the caller must explicitly call wd_arm afterward.
 */
bool wd_recover(WatchdogFailsafe *wd, bool ack_clear, uint32_t now_ms) {
    (void)wd;
    (void)ack_clear;
    (void)now_ms;
    /* TODO: implement explicit fault clearance without auto-arming. */
    return false;
}

#endif /* R05_WATCHDOG_FAILSAFE_H */
