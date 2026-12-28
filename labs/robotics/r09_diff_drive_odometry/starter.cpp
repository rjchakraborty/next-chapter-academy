#ifndef R09_DIFF_DRIVE_ODOMETRY_HPP
#define R09_DIFF_DRIVE_ODOMETRY_HPP

#include <cmath>
#include <cstdint>

namespace robotics {

inline constexpr double kPi = 3.14159265358979323846;

struct WheelSpeeds {
    double left = 0.0;
    double right = 0.0;
};

struct Twist2D {
    double v = 0.0;
    double w = 0.0;
};

struct Pose2D {
    double x = 0.0;
    double y = 0.0;
    double theta = 0.0;
};

struct DiffDriveParams {
    double wheel_radius_m = 0.05;
    double wheel_base_m = 0.30;
    int32_t ticks_per_rev = 1000;
};

/*
 * Normalize any finite angle in radians into [-pi, pi].
 * Return 0.0 if rad is non-finite.
 */
inline double normalize_angle(double rad) {
    (void)rad;
    /* TODO: wrap angle into [-pi, pi] safely. */
    return 0.0;
}

/*
 * Forward kinematics: (vl, vr) -> (v, w).
 * v = 0.5 * (vr + vl)
 * w = (vr - vl) / wheel_base_m
 * Return {0.0, 0.0} if wheel_base_m <= 0 or any input is non-finite.
 */
inline Twist2D forward_kinematics(const WheelSpeeds& wheels, double wheel_base_m) {
    (void)wheels;
    (void)wheel_base_m;
    /* TODO: compute body linear and angular velocity. */
    return {0.0, 0.0};
}

/*
 * Inverse kinematics: (v, w) -> (vl, vr).
 * vl = v - 0.5 * w * wheel_base_m
 * vr = v + 0.5 * w * wheel_base_m
 * Return {0.0, 0.0} if wheel_base_m <= 0 or any input is non-finite.
 */
inline WheelSpeeds inverse_kinematics(const Twist2D& twist, double wheel_base_m) {
    (void)twist;
    (void)wheel_base_m;
    /* TODO: compute left and right wheel linear velocities. */
    return {0.0, 0.0};
}

class DiffDriveOdometry {
public:
    explicit DiffDriveOdometry(const DiffDriveParams& params) : params_(params) {}

    /*
     * Reset pose to the given value with theta normalized to [-pi, pi].
     */
    void reset(const Pose2D& pose = {0.0, 0.0, 0.0}) {
        (void)pose;
        /* TODO: assign pose_ with normalized heading. */
    }

    /*
     * Integrate incremental wheel travel distances (meters) using midpoint rule:
     *   ds = 0.5 * (ds_right + ds_left)
     *   dtheta = (ds_right - ds_left) / wheel_base_m
     *   mid_theta = theta + 0.5 * dtheta
     *   x += ds * cos(mid_theta)
     *   y += ds * sin(mid_theta)
     *   theta = normalize_angle(theta + dtheta)
     * If wheel_base_m <= 0 or deltas are non-finite, leave pose_ unchanged.
     */
    Pose2D update_from_distances(double ds_left_m, double ds_right_m) {
        (void)ds_left_m;
        (void)ds_right_m;
        /* TODO: apply midpoint odometry update. */
        return pose_;
    }

    /*
     * Convert incremental encoder ticks to meters and delegate to
     * update_from_distances(). Leave pose_ unchanged if ticks_per_rev <= 0
     * or wheel_radius_m <= 0 or non-finite.
     */
    Pose2D update_from_ticks(int32_t d_ticks_left, int32_t d_ticks_right) {
        (void)d_ticks_left;
        (void)d_ticks_right;
        /* TODO: convert ticks to meters and call update_from_distances. */
        return pose_;
    }

    Pose2D pose() const { return pose_; }

private:
    DiffDriveParams params_;
    Pose2D pose_{0.0, 0.0, 0.0};
};

}  // namespace robotics

#endif  // R09_DIFF_DRIVE_ODOMETRY_HPP
