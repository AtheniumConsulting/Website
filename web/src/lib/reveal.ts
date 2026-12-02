import type { CSSProperties } from "react";

// Staggers the scroll reveal across a row of cards. The reveal itself lives in components/page-effects.tsx.
export const stagger = (i: number) => ({ "--i": i }) as CSSProperties;
