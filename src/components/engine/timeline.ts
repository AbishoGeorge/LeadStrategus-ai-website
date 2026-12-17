// One shared cycle for every moving part of the GTM engine, so each step follows the last:
// inputs stream in, the light pulse runs along the beams, each lens glows as the pulse
// reaches it, the beam flares at the exit, the eight workflows light up in order, and the
// outputs stream out. Times are fractions of the cycle (0 to 1).
export const ENGINE_CYCLE = 6; // seconds

// The pulse is a CSS mask sliding linearly across the beam image; its centre sits at
// x = -0.326 + 1.6 * f (as a fraction of the image width) at cycle time f.
const pulseTimeAt = (x: number) => (x + 0.326) / 1.6;

export const TIMES = {
  inputs: 0.02, // input streams start
  lenses: [0.396, 0.5615, 0.727].map(pulseTimeAt), // pulse reaches each lens centre
  exit: pulseTimeAt(0.885), // pulse leaves the far end of the tube
  workflows: Array.from({ length: 8 }, (_, i) => 0.66 + i * 0.04), // 01 → 08
  outputs: 0.8, // output streams start
};

/** CSS animation-delay that puts a keyframe's peak (at `peak`, 0 to 1) at cycle time `at`. */
export const delayFor = (at: number, peak = 0) => `${((at - peak) * ENGINE_CYCLE).toFixed(3)}s`;
