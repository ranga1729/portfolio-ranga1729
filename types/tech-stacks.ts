export type OrbitRingTier = "inner" | "middle" | "outer";

export interface TechStackItem {
  name: string;
  category: string;
  iconUrl: string;
  ring: OrbitRingTier;
}
