/** Edit these to change text baked into the R4X Bot Spline scene. */
export const heroSplineLabels = {
  /** Badge on the robot chest — hide it (box is sized for "R4X" only). */
  badge: "",
  /** Speech bubble copy */
  message: "Built for production.",
  /** Status line under the bot */
  tracking: "ONLINE",
  /** Hashtag on the scene — was "#splinehackaton" */
  hashtag: "",
  /** Secondary status — was "Initiating emotional response" */
  statusMessage: "",
} as const;

export type HeroSplineLabels = typeof heroSplineLabels;

/** Map scene object names → config keys (when names are stable). */
export const heroSplineObjectLabels: Record<string, keyof HeroSplineLabels> = {
  "Text 2": "badge",
  Message: "message",
  Text: "tracking",
};
