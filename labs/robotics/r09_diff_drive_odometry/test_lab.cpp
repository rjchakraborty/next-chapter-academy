#include <cmath>
#include <cstdio>
#include <limits>

#include "starter.cpp"

using robotics::DiffDriveOdometry;
using robotics::DiffDriveParams;
using robotics::Pose2D;
using robotics::Twist2D;
using robotics::WheelSpeeds;
using robotics::forward_kinematics;
using robotics::inverse_kinematics;
using robotics::kPi;
using robotics::normalize_angle;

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

void test_normalize_angle_wrap_bounds() {
    const double nan = std::numeric_limits<double>::quiet_NaN();
    const double wrap_3pi = normalize_angle(3.0 * kPi);
    const bool ok = near(normalize_angle(0.0), 0.0) &&
                    near(std::fabs(wrap_3pi), kPi) &&
                    (wrap_3pi >= -kPi && wrap_3pi <= kPi) &&
                    near(normalize_angle(-2.5 * kPi), -0.5 * kPi) &&
                    near(normalize_angle(2.5 * kPi), 0.5 * kPi) &&
                    near(normalize_angle(10.0 * kPi + 0.25), 0.25) &&
                    (normalize_angle(kPi) >= -kPi && normalize_angle(kPi) <= kPi) &&
                    near(normalize_angle(nan), 0.0);
    report("normalize_angle_wrap_bounds", ok);
}

void test_forward_inverse_kinematics_roundtrip() {
    const double base = 0.40;
    const Twist2D cmd{0.6, -1.2};
    const WheelSpeeds ws = inverse_kinematics(cmd, base);
    const Twist2D back = forward_kinematics(ws, base);

    const bool ok = near(ws.left, 0.84) &&
                    near(ws.right, 0.36) &&
                    near(back.v, cmd.v) &&
                    near(back.w, cmd.w);
    report("forward_inverse_kinematics_roundtrip", ok);
}

void test_straight_line_odometry_from_ticks() {
    const DiffDriveParams params{0.05, 0.30, 1000};
    DiffDriveOdometry odom(params);
    odom.reset({0.0, 0.0, 0.0});

    /* 2000 ticks = 2 wheel revolutions = 2 * 2*pi*0.05 = 0.2*pi m */
    const Pose2D p = odom.update_from_ticks(2000, 2000);
    const bool ok = near(p.x, 0.2 * kPi, 1e-6) &&
                    near(p.y, 0.0, 1e-6) &&
                    near(p.theta, 0.0, 1e-6);
    report("straight_line_odometry_from_ticks", ok);
}

void test_in_place_rotation_changes_theta_only() {
    const DiffDriveParams params{0.05, 0.40, 1000};
    DiffDriveOdometry odom(params);
    odom.reset({1.0, -2.0, 0.0});

    /* Right forward +0.1*pi, left backward -0.1*pi -> dtheta = 0.2*pi / 0.4 = pi/2 */
    const double step = 0.1 * kPi;
    const Pose2D p = odom.update_from_distances(-step, step);
    const bool ok = near(p.x, 1.0, 1e-6) &&
                    near(p.y, -2.0, 1e-6) &&
                    near(p.theta, 0.5 * kPi, 1e-6);
    report("in_place_rotation_changes_theta_only", ok);
}

void test_circular_arc_midpoint_accuracy() {
    const double base = 0.30;
    const DiffDriveParams params{0.05, base, 1000};
    DiffDriveOdometry odom(params);
    odom.reset({0.0, 0.0, 0.0});

    /* Drive CCW quarter-circle of radius R = 1.0 m in 100 small steps. */
    const double radius = 1.0;
    const int steps = 100;
    const double total_angle = 0.5 * kPi;
    const double dtheta = total_angle / static_cast<double>(steps);
    const double ds_left = (radius - 0.5 * base) * dtheta;
    const double ds_right = (radius + 0.5 * base) * dtheta;

    for (int i = 0; i < steps; ++i) {
        (void)odom.update_from_distances(ds_left, ds_right);
    }

    const Pose2D p = odom.pose();
    const bool ok = near(p.x, 1.0, 2e-3) &&
                    near(p.y, 1.0, 2e-3) &&
                    near(p.theta, 0.5 * kPi, 1e-6);
    report("circular_arc_midpoint_accuracy", ok);
}

void test_reverse_motion_and_angle_wrap() {
    const DiffDriveParams params{0.05, 0.40, 1000};
    DiffDriveOdometry odom(params);
    odom.reset({0.0, 0.0, kPi - 0.1});

    /* Rotate CCW by 0.4 rad -> wraps past +pi to -(pi - 0.3) */
    const double diff = 0.4 * 0.40;
    Pose2D p = odom.update_from_distances(-0.5 * diff, 0.5 * diff);
    const bool wrap_ok = (p.theta < 0.0) && near(p.theta, -kPi + 0.3, 1e-6);

    odom.reset({0.0, 0.0, 0.0});
    p = odom.update_from_distances(-0.5, -0.5);
    const bool rev_ok = near(p.x, -0.5, 1e-6) && near(p.y, 0.0, 1e-6);

    report("reverse_motion_and_angle_wrap", wrap_ok && rev_ok);
}

void test_invalid_params_and_nan_safety() {
    const double nan = std::numeric_limits<double>::quiet_NaN();
    const Twist2D t_bad = forward_kinematics({1.0, 1.0}, 0.0);
    const WheelSpeeds w_bad = inverse_kinematics({1.0, 0.0}, -0.3);

    const DiffDriveParams bad_params{0.0, 0.30, 0};
    DiffDriveOdometry bad_odom(bad_params);
    bad_odom.reset({1.0, 2.0, 0.5});
    const Pose2D p1 = bad_odom.update_from_ticks(100, 100);
    const Pose2D p2 = bad_odom.update_from_distances(nan, 0.1);

    const bool ok = near(t_bad.v, 0.0) && near(t_bad.w, 0.0) &&
                    near(w_bad.left, 0.0) && near(w_bad.right, 0.0) &&
                    near(p1.x, 1.0) && near(p1.y, 2.0) &&
                    near(p2.x, 1.0) && near(p2.y, 2.0);
    report("invalid_params_and_nan_safety", ok);
}

}  // namespace

int main() {
    test_normalize_angle_wrap_bounds();
    test_forward_inverse_kinematics_roundtrip();
    test_straight_line_odometry_from_ticks();
    test_in_place_rotation_changes_theta_only();
    test_circular_arc_midpoint_accuracy();
    test_reverse_motion_and_angle_wrap();
    test_invalid_params_and_nan_safety();
    std::printf("RESULT: passed=%d failed=%d\n", g_passed, g_failed);
    return (g_failed == 0) ? 0 : 1;
}
