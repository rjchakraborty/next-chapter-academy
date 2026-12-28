#ifndef R02_C_DEVICE_FSM_H
#define R02_C_DEVICE_FSM_H

#include <stdbool.h>
#include <stdint.h>

/* Control register bit definitions for a motor-bearing robot node. */
#define REG_FLAG_POWER    (1u << 0)
#define REG_FLAG_ARMED    (1u << 1)
#define REG_FLAG_MOTOR_EN (1u << 2)
#define REG_FLAG_FAULT    (1u << 3)
#define REG_FLAG_SAFE     (1u << 4)
#define REG_FLAG_ESTOP    (1u << 5)

typedef enum {
    DEV_IDLE = 0,
    DEV_ARMED = 1,
    DEV_RUNNING = 2,
    DEV_FAULT = 3,
    DEV_SAFE = 4
} DeviceState;

typedef enum {
    EVT_ARM = 0,
    EVT_START = 1,
    EVT_STOP = 2,
    EVT_FAULT = 3,
    EVT_CLEAR_SAFE = 4,
    EVT_RESET = 5
} DeviceEvent;

typedef struct {
    DeviceState state;
    uint32_t ctrl_reg;
    uint32_t transition_count;
    uint32_t invalid_count;
} DeviceFsm;

/*
 * Set all bits present in mask inside *reg.
 * Do nothing if reg is NULL.
 */
void reg_set_bits(uint32_t *reg, uint32_t mask) {
    (void)reg;
    (void)mask;
    /* TODO: implement bit set with NULL guard. */
}

/*
 * Clear all bits present in mask inside *reg.
 * Do nothing if reg is NULL.
 */
void reg_clear_bits(uint32_t *reg, uint32_t mask) {
    (void)reg;
    (void)mask;
    /* TODO: implement bit clear with NULL guard. */
}

/*
 * Toggle all bits present in mask inside *reg.
 * Do nothing if reg is NULL.
 */
void reg_toggle_bits(uint32_t *reg, uint32_t mask) {
    (void)reg;
    (void)mask;
    /* TODO: implement bit toggle with NULL guard. */
}

/*
 * Return true iff every bit in mask is set in reg.
 */
bool reg_has_all(uint32_t reg, uint32_t mask) {
    (void)reg;
    (void)mask;
    /* TODO: implement masked equality check. */
    return false;
}

/*
 * Initialize FSM to DEV_IDLE with REG_FLAG_POWER set and zero counters.
 * Do nothing if fsm is NULL.
 */
void device_fsm_init(DeviceFsm *fsm) {
    (void)fsm;
    /* TODO: initialize state, ctrl_reg, transition_count, invalid_count. */
}

/*
 * Advance the device state machine by one event.
 *
 * Allowed transitions:
 *   IDLE    + EVT_ARM        -> ARMED   (requires POWER set, ESTOP clear; sets ARMED, clears SAFE)
 *   ARMED   + EVT_START      -> RUNNING (requires ESTOP clear; sets MOTOR_EN)
 *   ARMED   + EVT_STOP       -> IDLE    (clears ARMED and MOTOR_EN)
 *   RUNNING + EVT_STOP       -> ARMED   (clears MOTOR_EN)
 *   any except FAULT + EVT_FAULT -> FAULT (clears MOTOR_EN and ARMED, sets FAULT)
 *   FAULT   + EVT_CLEAR_SAFE -> SAFE    (clears MOTOR_EN and ARMED, keeps FAULT, sets SAFE)
 *   SAFE    + EVT_RESET      -> IDLE    (requires ESTOP clear; clears FAULT, SAFE, ARMED, MOTOR_EN)
 *
 * Invalid or interlock-blocked transitions leave state unchanged,
 * increment invalid_count, and return false.
 * Valid transitions update state and ctrl_reg, increment transition_count,
 * and return true.
 * Return false if fsm is NULL.
 */
bool device_fsm_step(DeviceFsm *fsm, DeviceEvent evt) {
    (void)fsm;
    (void)evt;
    /* TODO: implement deterministic transition switch with register updates. */
    return false;
}

/*
 * Return a stable uppercase name for state ("IDLE", "ARMED", "RUNNING",
 * "FAULT", "SAFE", or "UNKNOWN" for out-of-range values).
 */
const char *device_state_name(DeviceState state) {
    (void)state;
    /* TODO: map enum values to static string literals. */
    return "UNKNOWN";
}

#endif /* R02_C_DEVICE_FSM_H */
