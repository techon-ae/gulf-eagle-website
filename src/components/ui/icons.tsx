import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const ArrowUpRight = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
export const Plus = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const Close = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const Menu = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const ChevronDown = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);
export const ChevronsRight = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...p}>
    <path d="m6 6 6 6-6 6M13 6l6 6-6 6" />
  </svg>
);
export const Download = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...p}>
    <path d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14" />
  </svg>
);
export const Phone = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...p}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
);
export const Mail = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
export const Pin = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...p}>
    <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);
export const Check = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...base} {...p}>
    <path d="m5 12 5 5 9-10" />
  </svg>
);

/* Line icons for the service cards, drawn to match the Figma expertise icons. */
export const ServiceIcon = ({ name, ...p }: P & { name: "civil" | "metal" | "caravan" | "mep" }) => {
  const s = { ...base, strokeWidth: 1.6 };
  switch (name) {
    case "civil":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true" {...s} {...p}>
          <path d="M6 42h36M10 42V18l10-6v30M20 42V8l18 8v26M26 18h6M26 24h6M26 30h6M14 24h2M14 30h2" />
        </svg>
      );
    case "metal":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true" {...s} {...p}>
          <path d="M4 40h40M8 40V22a16 16 0 0 1 32 0v18M8 26h32M14 40V26M34 40V26M24 6v20M16 9l8 8 8-8" />
        </svg>
      );
    case "caravan":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true" {...s} {...p}>
          <rect x="4" y="12" width="34" height="22" rx="3" />
          <path d="M38 28h6M10 18h8v8h-8zM24 18h8v16M4 34h34" />
          <circle cx="14" cy="38" r="3" />
        </svg>
      );
    case "mep":
      return (
        <svg viewBox="0 0 48 48" aria-hidden="true" {...s} {...p}>
          <path d="M26 4 12 26h12l-2 18 14-22H24l2-18Z" />
        </svg>
      );
  }
};
