#include <stdio.h>
#include <string.h>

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

static void test_reg_bitmask_ops(void) {
    uint32_t reg = 0u;
    reg_set_bits(&reg, REG_FLAG_POWER | REG_FLAG_ARMED);
    bool ok = reg_has_all(reg, REG_FLAG_POWER | REG_FLAG_ARMED) &&
              !reg_has_all(reg, REG_FLAG_POWER | REG_FLAG_MOTOR_EN);

    reg_toggle_bits(&reg, REG_FLAG_ARMED | REG_FLAG_ESTOP);
    ok = ok && !reg_has_all(reg, REG_FLAG_ARMED) &&
         reg_has_all(reg, REG_FLAG_ESTOP | REG_FLAG_POWER);

    reg_clear_bits(&reg, REG_FLAG_ESTOP);
    ok = ok && (reg == REG_FLAG_POWER);
    reg_clear_bits(&reg, REG_FLAG_ESTOP); /* clearing a clear bit must not set it */
    ok = ok && (reg == REG_FLAG_POWER);

    reg_set_bits(NULL, REG_FLAG_FAULT);
    reg_clear_bits(NULL, REG_FLAG_FAULT);
    reg_toggle_bits(NULL, REG_FLAG_FAULT);

    report("reg_bitmask_ops", ok);
}

static void test_init_state_and_flags(void) {
    DeviceFsm fsm = { DEV_FAULT, 0xFFFFFFFFu, 9u, 7u };
    device_fsm_init(&fsm);

    bool ok = (fsm.state == DEV_IDLE) &&
              (fsm.ctrl_reg == REG_FLAG_POWER) &&
              (fsm.transition_count == 0u) &&
              (fsm.invalid_count == 0u);
    report("init_state_and_flags", ok);
}

static void test_nominal_idle_armed_running_stop(void) {
    DeviceFsm fsm = {0};
    device_fsm_init(&fsm);

    bool ok = device_fsm_step(&fsm, EVT_ARM) &&
              (fsm.state == DEV_ARMED) &&
              reg_has_all(fsm.ctrl_reg, REG_FLAG_POWER | REG_FLAG_ARMED) &&
              !reg_has_all(fsm.ctrl_reg, REG_FLAG_MOTOR_EN);

    ok = ok && device_fsm_step(&fsm, EVT_START) &&
         (fsm.state == DEV_RUNNING) &&
         reg_has_all(fsm.ctrl_reg, REG_FLAG_ARMED | REG_FLAG_MOTOR_EN);

    ok = ok && device_fsm_step(&fsm, EVT_STOP) &&
         (fsm.state == DEV_ARMED) &&
         !reg_has_all(fsm.ctrl_reg, REG_FLAG_MOTOR_EN) &&
         reg_has_all(fsm.ctrl_reg, REG_FLAG_ARMED);

    ok = ok && device_fsm_step(&fsm, EVT_STOP) &&
         (fsm.state == DEV_IDLE) &&
         !reg_has_all(fsm.ctrl_reg, REG_FLAG_ARMED) &&
         (fsm.transition_count == 4u) &&
         (fsm.invalid_count == 0u);

    report("nominal_idle_armed_running_stop", ok);
}

static void test_reject_invalid_transitions(void) {
    DeviceFsm fsm = {0};
    device_fsm_init(&fsm);

    bool ok = !device_fsm_step(&fsm, EVT_START) &&
              !device_fsm_step(&fsm, EVT_STOP) &&
              !device_fsm_step(&fsm, EVT_CLEAR_SAFE) &&
              !device_fsm_step(&fsm, EVT_RESET) &&
              (fsm.state == DEV_IDLE) &&
              (fsm.invalid_count == 4u) &&
              (fsm.transition_count == 0u);

    ok = ok && device_fsm_step(&fsm, EVT_ARM);
    ok = ok && !device_fsm_step(&fsm, EVT_RESET) &&
         !device_fsm_step(&fsm, EVT_CLEAR_SAFE) &&
         (fsm.state == DEV_ARMED);

    ok = ok && device_fsm_step(&fsm, EVT_START);
    ok = ok && !device_fsm_step(&fsm, EVT_ARM) &&
         !device_fsm_step(&fsm, EVT_RESET) &&
         (fsm.state == DEV_RUNNING) &&
         (fsm.invalid_count == 8u);

    report("reject_invalid_transitions", ok);
}

static void test_fault_and_safe_recovery_sequence(void) {
    DeviceFsm fsm = {0};
    device_fsm_init(&fsm);
    bool ok = device_fsm_step(&fsm, EVT_ARM) &&
              device_fsm_step(&fsm, EVT_START);

    ok = ok && device_fsm_step(&fsm, EVT_FAULT) &&
         (fsm.state == DEV_FAULT) &&
         reg_has_all(fsm.ctrl_reg, REG_FLAG_FAULT) &&
         !reg_has_all(fsm.ctrl_reg, REG_FLAG_MOTOR_EN) &&
         !reg_has_all(fsm.ctrl_reg, REG_FLAG_ARMED);

    /* Cannot jump directly from FAULT to IDLE or ARMED. */
    ok = ok && !device_fsm_step(&fsm, EVT_RESET) &&
         !device_fsm_step(&fsm, EVT_ARM) &&
         !device_fsm_step(&fsm, EVT_FAULT) &&
         (fsm.state == DEV_FAULT);

    ok = ok && device_fsm_step(&fsm, EVT_CLEAR_SAFE) &&
         (fsm.state == DEV_SAFE) &&
         reg_has_all(fsm.ctrl_reg, REG_FLAG_FAULT | REG_FLAG_SAFE);

    ok = ok && !device_fsm_step(&fsm, EVT_ARM) &&
         device_fsm_step(&fsm, EVT_RESET) &&
         (fsm.state == DEV_IDLE) &&
         !reg_has_all(fsm.ctrl_reg, REG_FLAG_FAULT) &&
         !reg_has_all(fsm.ctrl_reg, REG_FLAG_SAFE);

    report("fault_and_safe_recovery_sequence", ok);
}

static void test_estop_blocks_arm_start_and_reset(void) {
    DeviceFsm fsm = {0};
    device_fsm_init(&fsm);

    reg_set_bits(&fsm.ctrl_reg, REG_FLAG_ESTOP);
    bool ok = !device_fsm_step(&fsm, EVT_ARM) && (fsm.state == DEV_IDLE);

    reg_clear_bits(&fsm.ctrl_reg, REG_FLAG_ESTOP);
    ok = ok && device_fsm_step(&fsm, EVT_ARM);
    reg_set_bits(&fsm.ctrl_reg, REG_FLAG_ESTOP);
    ok = ok && !device_fsm_step(&fsm, EVT_START) && (fsm.state == DEV_ARMED);

    ok = ok && device_fsm_step(&fsm, EVT_FAULT) &&
         device_fsm_step(&fsm, EVT_CLEAR_SAFE) &&
         !device_fsm_step(&fsm, EVT_RESET) &&
         (fsm.state == DEV_SAFE);

    reg_clear_bits(&fsm.ctrl_reg, REG_FLAG_ESTOP);
    ok = ok && device_fsm_step(&fsm, EVT_RESET) && (fsm.state == DEV_IDLE);

    report("estop_blocks_arm_start_and_reset", ok);
}

static void test_power_off_blocks_arm(void) {
    DeviceFsm fsm = {0};
    device_fsm_init(&fsm);
    reg_clear_bits(&fsm.ctrl_reg, REG_FLAG_POWER);

    bool ok = !device_fsm_step(&fsm, EVT_ARM) &&
              (fsm.state == DEV_IDLE) &&
              (fsm.invalid_count == 1u);

    report("power_off_blocks_arm", ok);
}

static void test_null_pointer_and_state_names(void) {
    device_fsm_init(NULL);
    bool ok = !device_fsm_step(NULL, EVT_ARM) &&
              strcmp(device_state_name(DEV_IDLE), "IDLE") == 0 &&
              strcmp(device_state_name(DEV_ARMED), "ARMED") == 0 &&
              strcmp(device_state_name(DEV_RUNNING), "RUNNING") == 0 &&
              strcmp(device_state_name(DEV_FAULT), "FAULT") == 0 &&
              strcmp(device_state_name(DEV_SAFE), "SAFE") == 0 &&
              strcmp(device_state_name((DeviceState)99), "UNKNOWN") == 0;

    report("null_pointer_and_state_names", ok);
}

int main(void) {
    test_reg_bitmask_ops();
    test_init_state_and_flags();
    test_nominal_idle_armed_running_stop();
    test_reject_invalid_transitions();
    test_fault_and_safe_recovery_sequence();
    test_estop_blocks_arm_start_and_reset();
    test_power_off_blocks_arm();
    test_null_pointer_and_state_names();
    printf("RESULT: passed=%d failed=%d\n", g_passed, g_failed);
    return (g_failed == 0) ? 0 : 1;
}
