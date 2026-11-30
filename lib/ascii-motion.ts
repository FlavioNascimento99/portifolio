export const asciiMotionConfig = {
  speedMultiplier: 1.6,
  modelScale: 0.75,
  sceneTransitionMs: 680,
  layoutTransitionMs: 460,
  transitionEasing: 'cubic-bezier(.22,.7,.2,1)',
  rotation: {
    // Angular velocity in rad/s before applying the global speed multiplier.
    x: 0.12,
    y: 0.18,
    z: {
      amplitude: 0.16,
      frequency: 0.27,
    },
  },
  cameraDistance: 4,
} as const;
