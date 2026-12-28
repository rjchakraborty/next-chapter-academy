#ifndef R08_PID_CONTROLLER_HPP
#define R08_PID_CONTROLLER_HPP

#include <algorithm>
#include <cmath>

namespace robotics {

struct PidConfig {
    double kp = 0.0;
    double ki = 0.0;
    double kd = 0.0;
    double out_min = -1.0;
    double out_max = 1.0;
    double i_min = -10.0;
    double i_max = 10.0;
};

class PidController {
public:
    explicit PidController(const PidConfig& cfg) : cfg_(cfg) {}

    /*
     * Clear accumulated integral, previous measurement, and last output.
     */
    void reset() {
        /* TODO: reset internal controller state. */
    }

    /*
     * Compute one discrete PID update step.
     *
     * Requirements:
     * 1. If dt <= 0 or any input is non-finite, leave state unchanged and
     *    return the clamped last_output_.
     * 2. Compute error = setpoint - measurement and P = kp * error.
     * 3. Compute derivative-on-measurement to avoid setpoint kick:
     *      on the first valid sample, D = 0.0;
     *      otherwise, D = -kd * (measurement - prev_meas_) / dt.
     * 4. Integral anti-windup (clamping + conditional integration):
     *      cand_i = clamp(integral_ + error * dt, i_min, i_max)
     *      unsat = P + ki * cand_i + D
     *      Commit integral_ = cand_i unless output is saturated high with
     *      error > 0, or saturated low with error < 0.
     * 5. Clamp final output u = clamp(P + ki * integral_ + D, out_min, out_max).
     * 6. Save prev_meas_ = measurement, has_prev_ = true, last_output_ = u.
     */
    double update(double setpoint, double measurement, double dt) {
        (void)setpoint;
        (void)measurement;
        (void)dt;
        /* TODO: implement discrete PID with anti-windup and D-on-measurement. */
        return 0.0;
    }

    double integral() const { return integral_; }
    double last_output() const { return last_output_; }

private:
    PidConfig cfg_;
    double integral_ = 0.0;
    double prev_meas_ [[maybe_unused]] = 0.0;
    double last_output_ = 0.0;
    bool has_prev_ [[maybe_unused]] = false;
};

}  // namespace robotics

#endif  // R08_PID_CONTROLLER_HPP
