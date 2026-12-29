export type ContrastPair = {
  fg: string;
  bg: string;
  min: number;
  kind: "text" | "ui";
};

export type ContrastResult = ContrastPair & {
  fgValue: string;
  bgValue: string;
  ratio: number;
  ok: boolean;
};

export type ThemeSource = {
  name: "light" | "dark" | "high-contrast";
  files: string[];
};

export declare const pairs: ContrastPair[];
export declare const themes: ThemeSource[];
export declare function flatten(
  node: unknown,
  prefix?: string[],
  out?: Record<string, unknown>,
): Record<string, unknown>;
export declare function resolve(
  value: unknown,
  tokens: Record<string, unknown>,
  seen?: Set<string>,
): unknown;
export declare function hexToRgb(hex: string): { r: number; g: number; b: number };
export declare function luminance(rgb: { r: number; g: number; b: number }): number;
export declare function contrast(a: string, b: string): number;
export declare function checkPairs(tokens: Record<string, unknown>): ContrastResult[];
