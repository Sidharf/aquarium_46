/**
 * Mock data for aquarium features (localhost only, no backend).
 */

export const TANK_CONFIG = {
  width: 12,
  height: 8,
  depth: 6,
  waterLevel: 6.5,
} as const;

export const FILTER_STATE = {
  defaultOn: true,
  scumAccumulateSeconds: 10,
} as const;

export const ORANGE_FISH = {
  species: "clownfish",
  colorBody: "#ff8c42",
  colorStripes: "#ffffff",
  speed: 0.8,
  preferredRegion: "bottom-right" as const,
} as const;

export const BLUE_FISH = {
  colorBody: "#1a237e",
  colorFins: "#ffeb3b",
  colorTail: "#ffeb3b",
  swimSpeed: 0.3,
  wriggleDurationMs: 3000,
} as const;

export const SHIPWRECK_LABEL = "seabench" as const;

export const PEBBLES = {
  count: 40,
  colorBase: "#d4a574",
  colorVariance: 0.15,
  minRadius: 0.15,
  maxRadius: 0.35,
} as const;

export const PLANT = {
  leafCount: 12,
  stemHeight: 1.2,
  swayAmount: 0.08,
  elasticSwingDuration: 2,
} as const;

export const WATERLINE = {
  waveAmplitude: 0.05,
  waveFrequency: 2,
  bubbleCount: 30,
} as const;
