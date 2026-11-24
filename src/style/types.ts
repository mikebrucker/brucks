export const Sides = {
  left: "left",
  right: "right",
} as const;
export type Side = keyof typeof Sides;
export const sides: Array<Side> = Object.values(Sides);
