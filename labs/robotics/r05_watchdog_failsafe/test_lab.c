#include <limits.h>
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

static void test_init_starts_disarmed_safe(void) {
    WatchdogFailsafe wd = { true, true, true, WD_FAULT_TIMEOUT, 999u, 999u, 999, 123, 42u };
    wd_init(&wd, 100u, -50, 10u);

    bool ok = !wd.armed &&
              !wd.estop_active &&
              !wd.fault_latched &&
              (wd.fault == WD_OK) &&
              (wd.timeout_ms == 100u) &&
              (wd.max_abs_cmd == 0) &&
              (wd.output_cmd == 0) &&
              (wd.fault_count == 0u);
    report("init_starts_disarmed_safe", ok);
}

static void test_nominal_arm_kick_and_command(void) {
    WatchdogFailsafe wd = {0};
    wd_init(&wd, 100u, 500, 0u);

    bool ok = !wd_command(&wd, 200, 10u) && (wd.output_cmd == 0);
    ok = ok && wd_arm(&wd, 10u) && wd.armed;
    ok = ok && wd_command(&wd, 250, 50u) && (wd.output_cmd == 250);
    ok = ok && wd_kick(&wd, 80u) && wd_poll(&wd, 179u);
    ok = ok && wd_command(&wd, -500, 179u) && (wd.output_cmd == -500);
    ok = ok && (wd.fault == WD_OK) && (wd.fault_count == 0u);
    report("nominal_arm_kick_and_command", ok);
}

static void test_heartbeat_hang_trips_timeout_and_cuts_output(void) {
    WatchdogFailsafe wd = {0};
    wd_init(&wd, 50u, 300, 100u);

    bool ok = wd_arm(&wd, 100u) &&
              wd_command(&wd, 200, 120u) &&
              wd_poll(&wd, 149u) &&
              !wd_poll(&wd, 150u) &&
              !wd.armed &&
              wd.fault_latched &&
              (wd.fault == WD_FAULT_TIMEOUT) &&
              (wd.output_cmd == 0) &&
              (wd.fault_count == 1u) &&
              !wd_kick(&wd, 160u) &&
              !wd_command(&wd, 100, 160u);

    /* A command after the deadline trips the fault itself, without a separate poll. */
    WatchdogFailsafe late = {0};
    wd_init(&late, 50u, 300, 0u);
    ok = ok && wd_arm(&late, 0u) && !wd_command(&late, 100, 60u) &&
         (late.fault == WD_FAULT_TIMEOUT) && (late.output_cmd == 0);

    /* A later E-stop must not hide the first fault. */
    wd_set_estop(&wd, true);
    ok = ok && (wd.fault == WD_FAULT_TIMEOUT) && (wd.fault_count == 1u);
    report("heartbeat_hang_trips_timeout_and_cuts_output", ok);
}

static void test_tick_wraparound_heartbeat_safe(void) {
    WatchdogFailsafe wd = {0};
    wd_init(&wd, 40u, 300, 0xFFFFFFE0u);

    bool ok = wd_arm(&wd, 0xFFFFFFE0u) &&
              wd_poll(&wd, 0xFFFFFFF0u) &&
              wd_poll(&wd, 0x00000007u) &&
              wd_kick(&wd, 0x00000007u) &&
              wd_poll(&wd, 0x0000002Eu) &&
              !wd_poll(&wd, 0x0000002Fu) &&
              (wd.fault == WD_FAULT_TIMEOUT);
    report("tick_wraparound_heartbeat_safe", ok);
}

static void test_invalid_command_latches_fault_and_int16_min_safe(void) {
    WatchdogFailsafe wd1 = {0}, wd2 = {0};
    wd_init(&wd1, 100u, 200, 0u);
    bool ok = wd_arm(&wd1, 0u) &&
              wd_command(&wd1, 150, 10u) &&
              !wd_command(&wd1, 201, 20u) &&
              wd1.fault_latched &&
              (wd1.fault == WD_FAULT_INVALID_CMD) &&
              (wd1.output_cmd == 0) &&
              !wd1.armed;

    wd_init(&wd2, 100u, 200, 0u);
    ok = ok && wd_arm(&wd2, 0u) &&
         !wd_command(&wd2, INT16_MIN, 10u) &&
         wd2.fault_latched &&
         (wd2.fault == WD_FAULT_INVALID_CMD) &&
         (wd2.output_cmd == 0);
    report("invalid_command_latches_fault_and_int16_min_safe", ok);
}

static void test_estop_cuts_output_and_blocks_recovery_until_released(void) {
    WatchdogFailsafe wd = {0};
    wd_init(&wd, 100u, 400, 0u);
    bool ok = wd_arm(&wd, 0u) && wd_command(&wd, 300, 10u);

    wd_set_estop(&wd, true);
    ok = ok && !wd.armed &&
         wd.fault_latched &&
         (wd.fault == WD_FAULT_ESTOP) &&
         (wd.output_cmd == 0) &&
         !wd_recover(&wd, true, 20u) &&
         !wd_arm(&wd, 20u);

    /* Releasing E-stop alone must not clear fault or re-arm. */
    wd_set_estop(&wd, false);
    ok = ok && wd.fault_latched && !wd.armed && (wd.output_cmd == 0);
    ok = ok && wd_recover(&wd, true, 30u) && !wd.fault_latched && !wd.armed;
    ok = ok && wd_arm(&wd, 30u) && wd_command(&wd, 100, 40u) && (wd.output_cmd == 100);
    report("estop_cuts_output_and_blocks_recovery_until_released", ok);
}

static void test_explicit_recovery_requires_ack_and_rearm(void) {
    WatchdogFailsafe wd = {0};
    wd_init(&wd, 20u, 100, 0u);
    bool ok = wd_arm(&wd, 0u) && !wd_poll(&wd, 20u);

    ok = ok && !wd_recover(&wd, false, 30u) && wd.fault_latched;
    ok = ok && wd_recover(&wd, true, 30u) &&
         !wd.fault_latched &&
         (wd.fault == WD_OK) &&
         !wd.armed &&
         (wd.output_cmd == 0);
    ok = ok && !wd_command(&wd, 50, 35u);
    ok = ok && wd_arm(&wd, 40u) && wd_command(&wd, 50, 45u) && (wd.output_cmd == 50);
    report("explicit_recovery_requires_ack_and_rearm", ok);
}

static void test_null_safety_and_zero_timeout_reject(void) {
    WatchdogFailsafe wd = {0};
    wd_init(&wd, 0u, 100, 0u);
    wd_init(NULL, 10u, 100, 0u);
    wd_set_estop(NULL, true);

    bool ok = !wd_arm(&wd, 0u) &&
              !wd_arm(NULL, 0u) &&
              !wd_kick(NULL, 0u) &&
              !wd_poll(NULL, 0u) &&
              !wd_command(NULL, 10, 0u) &&
              !wd_recover(NULL, true, 0u);
    report("null_safety_and_zero_timeout_reject", ok);
}

int main(void) {
    test_init_starts_disarmed_safe();
    test_nominal_arm_kick_and_command();
    test_heartbeat_hang_trips_timeout_and_cuts_output();
    test_tick_wraparound_heartbeat_safe();
    test_invalid_command_latches_fault_and_int16_min_safe();
    test_estop_cuts_output_and_blocks_recovery_until_released();
    test_explicit_recovery_requires_ack_and_rearm();
    test_null_safety_and_zero_timeout_reject();
    printf("RESULT: passed=%d failed=%d\n", g_passed, g_failed);
    return (g_failed == 0) ? 0 : 1;
}
