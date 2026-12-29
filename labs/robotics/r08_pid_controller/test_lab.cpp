#include <cmath>
#include <cstdio>
#include <limits>

#include "starter.cpp"

using robotics::PidConfig;
using robotics::PidController;

namespace {

int g_passed = 0;
int g_failed = 0;

void report(const char* name, bool ok) {
    if (ok) {
        std::printf("PASS: %s\n", name);
        g_passed += 1;
    } else {
        std::printf("FAIL: %s\n", name);
        g_failed += 1;
    }
}

bool near(double a, double b, double eps = 1e-6) {
    return std::fabs(a - b) <= eps;
}

void test_proportional_and_output_clamping() {
    PidConfig cfg{2.0, 0.0, 0.0, -5.0, 5.0, -10.0, 10.0};
    PidController pid(cfg);

    const double u1 = pid.update(1.5, 0.0, 0.01);
    const double u2 = pid.update(10.0, 0.0, 0.01);
    const double u3 = pid.update(-10.0, 0.0, 0.01);

    const bool ok = near(u1, 3.0) && near(u2, 5.0) && near(u3, -5.0);
    report("proportional_and_output_clamping", ok);
}

void test_derivative_on_measurement_no_setpoint_kick() {
    PidConfig cfg{1.0, 0.0, 0.5, -100.0, 100.0, -10.0, 10.0};
    PidController pid(cfg);

    (void)pid.update(0.0, 2.0, 0.01);
    /* Large setpoint step while measurement stays constant: D term must be 0. */
    const double u = pid.update(10.0, 2.0, 0.01);
    const bool ok = near(u, 8.0);
    report("derivative_on_measurement_no_setpoint_kick", ok);
}

void test_derivative_opposes_measurement_change() {
    PidConfig cfg{0.0, 0.0, 0.2, -100.0, 100.0, -10.0, 10.0};
    PidController pid(cfg);

    const double u1 = pid.update(5.0, 1.0, 0.02);
    const double u2 = pid.update(5.0, 1.5, 0.02);  // dm/dt = 25 -> D = -5.0
    const bool ok = near(u1, 0.0) && near(u2, -5.0);
    report("derivative_opposes_measurement_change", ok);
}

void test_anti_windup_prevents_runaway_under_saturation() {
    PidConfig cfg{2.0, 10.0, 0.0, -10.0, 10.0, -5.0, 5.0};
    PidController pid(cfg);

    for (int i = 0; i < 500; ++i) {
        (void)pid.update(50.0, 0.0, 0.01);
    }

    const double sat_integral = pid.integral();
    const double sat_out = pid.last_output();
    /* Dropping setpoint below current measurement should quickly drive output negative. */
    const double recovery_out = pid.update(-2.0, 0.0, 0.01);

    /* Same protection when saturated low. */
    PidController low(cfg);
    for (int i = 0; i < 500; ++i) {
        (void)low.update(-50.0, 0.0, 0.01);
    }
    const bool low_ok = near(low.last_output(), -10.0) && (low.integral() >= -0.1);

    /* Unsaturated output: the integral still stops at i_max. */
    PidController limited(PidConfig{0.0, 1.0, 0.0, -100.0, 100.0, -0.5, 0.5});
    for (int i = 0; i < 100; ++i) {
        (void)limited.update(1.0, 0.0, 0.1);
    }

    const bool ok = near(sat_out, 10.0) &&
                    (sat_integral <= 0.1) &&
                    (recovery_out < 0.0) &&
                    low_ok && near(limited.integral(), 0.5);
    report("anti_windup_prevents_runaway_under_saturation", ok);
}

void test_step_response_overshoot_and_steady_state_error() {
    /* First-order wheel plant: d(omega)/dt = (u - damping * omega) / inertia */
    PidConfig cfg{2.2, 4.0, 0.05, -24.0, 24.0, -10.0, 10.0};
    PidController pid(cfg);

    const double setpoint = 10.0;
    const double dt = 0.005;
    const double inertia = 0.25;
    const double damping = 0.8;

    double omega = 0.0;
    double peak = 0.0;
    for (int i = 0; i < 800; ++i) {
        const double u = pid.update(setpoint, omega, dt);
        omega += ((u - damping * omega) / inertia) * dt;
        if (omega > peak) {
            peak = omega;
        }
    }

    const double overshoot_pct = ((peak - setpoint) / setpoint) * 100.0;
    const double ss_error = std::fabs(setpoint - omega);
    const bool ok = (overshoot_pct < 15.0) && (ss_error < 0.05) && (omega > 0.0);
    report("step_response_overshoot_and_steady_state_error", ok);
}

void test_reset_clears_integral_and_prev_measurement() {
    PidConfig cfg{1.0, 5.0, 0.2, -10.0, 10.0, -10.0, 10.0};
    PidController pid(cfg);

    (void)pid.update(2.0, 0.0, 0.1);
    (void)pid.update(2.0, 0.5, 0.1);
    pid.reset();

    const double u_after = pid.update(1.0, 1.0, 0.1);
    const bool ok = near(pid.integral(), 0.0) &&
                    near(pid.last_output(), 0.0) &&
                    near(u_after, 0.0);
    report("reset_clears_integral_and_prev_measurement", ok);
}

void test_invalid_dt_and_nan_safety() {
    PidConfig cfg{2.0, 1.0, 0.1, -5.0, 5.0, -5.0, 5.0};
    PidController pid(cfg);

    const double good = pid.update(1.0, 0.0, 0.1);
    const double saved_i = pid.integral();
    const double nan = std::numeric_limits<double>::quiet_NaN();

    const double r_zero_dt = pid.update(5.0, 0.0, 0.0);
    const double r_neg_dt = pid.update(5.0, 0.0, -0.1);
    const double r_nan_sp = pid.update(nan, 0.0, 0.1);
    const double r_nan_m = pid.update(5.0, nan, 0.1);

    const bool ok = (good > 0.0) &&
                    near(r_zero_dt, good) &&
                    near(r_neg_dt, good) &&
                    near(r_nan_sp, good) &&
                    near(r_nan_m, good) &&
                    near(pid.integral(), saved_i);
    report("invalid_dt_and_nan_safety", ok);
}

}  // namespace

int main() {
    test_proportional_and_output_clamping();
    test_derivative_on_measurement_no_setpoint_kick();
    test_derivative_opposes_measurement_change();
    test_anti_windup_prevents_runaway_under_saturation();
    test_step_response_overshoot_and_steady_state_error();
    test_reset_clears_integral_and_prev_measurement();
    test_invalid_dt_and_nan_safety();
    std::printf("RESULT: passed=%d failed=%d\n", g_passed, g_failed);
    return (g_failed == 0) ? 0 : 1;
}
