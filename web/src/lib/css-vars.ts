import type { CSSProperties } from "react";

// Sets CSS custom properties per element, as the Option 9 design does.
export const cv = (o: Record<string, string | number>) => o as CSSProperties;
