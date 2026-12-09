export type DisciplineId = "technology" | "ai" | "finance" | "physics";

export interface DisciplinePreset {
  id: DisciplineId;
  label: string;
  outerRing: [number, number, number];
  midRing: [number, number, number];
  innerRing: [number, number, number];
  coreTilt: [number, number, number];
  accentHex: string;
  cobaltIntensity: number;
  spinRate: number;
  weights: [number, number, number, number];
}

export const DISCIPLINES: DisciplinePreset[] = [
  {
    id: "technology",
    label: "Technology",
    outerRing: [0.52, 0.24, -0.32],
    midRing: [-0.78, 0.48, 0.42],
    innerRing: [1.08, -0.34, 0.62],
    coreTilt: [0.22, 0.4, 0.14],
    accentHex: "#6ba2ff",
    cobaltIntensity: 1.0,
    spinRate: 0.14,
    weights: [1, 0, 0, 0],
  },
  {
    id: "ai",
    label: "AI",
    outerRing: [0.88, -0.44, 0.28],
    midRing: [-0.32, 0.92, -0.52],
    innerRing: [0.46, 0.56, -0.84],
    coreTilt: [-0.28, 0.85, 0.32],
    accentHex: "#4f8bff",
    cobaltIntensity: 1.35,
    spinRate: 0.19,
    weights: [0, 1, 0, 0],
  },
  {
    id: "finance",
    label: "Finance",
    outerRing: [1.52, 0.0, 0.0],
    midRing: [0.06, 0.0, 0.0],
    innerRing: [0.78, 0.0, Math.PI / 2],
    coreTilt: [0.0, 0.0, 0.0],
    accentHex: "#9ec2ff",
    cobaltIntensity: 0.85,
    spinRate: 0.1,
    weights: [0, 0, 1, 0],
  },
  {
    id: "physics",
    label: "Physics",
    outerRing: [0.64, 0.72, -0.58],
    midRing: [-0.94, -0.42, 0.74],
    innerRing: [0.28, 1.05, 0.24],
    coreTilt: [0.58, 0.28, -0.44],
    accentHex: "#2563eb",
    cobaltIntensity: 1.45,
    spinRate: 0.16,
    weights: [0, 0, 0, 1],
  },
];

export const DISCIPLINE_MAP: Record<DisciplineId, DisciplinePreset> = {
  technology: DISCIPLINES[0],
  ai: DISCIPLINES[1],
  finance: DISCIPLINES[2],
  physics: DISCIPLINES[3],
};
