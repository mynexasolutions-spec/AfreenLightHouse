import type { ReactNode } from "react";

const paths = {
  chandelier: (
    <>
      <path d="M24 3v9M21 12h6l-1.5 5h-3zM24 17v14M20 31h8l-4 6zM24 37v4" />
      <path d="M24 29C15 35 7 32 7 24M24 29c9 6 17 3 17-5M24 27c-5 3-9 1-9-5M24 27c5 3 9 1 9-5" />
      <path d="M4 24h6M38 24h6M12 22h6M30 22h6M7 24v-4M41 24v-4M15 22v-4M33 22v-4" />
      <path d="M7 14c2 3 2 5 0 6-2-1-2-3 0-6zM41 14c2 3 2 5 0 6-2-1-2-3 0-6zM15 12c2 3 2 5 0 6-2-1-2-3 0-6zM33 12c2 3 2 5 0 6-2-1-2-3 0-6z" />
      <path d="M12 33v3M36 33v3" />
    </>
  ),
  generator: (
    <>
      <rect x="5" y="14" width="38" height="24" rx="3" />
      <path d="M14 14V9h20v5M10 38v4M38 38v4M10 21h5M10 26h5M10 31h5M33 21h5M33 26h5M33 31h5" />
      <path d="m25 19-5 8h7l-4 7" />
    </>
  ),
  heater: (
    <>
      <path d="M6 14C9 7 16 4 24 4s15 3 18 10zM17 14l2 8h10l2-8M22 22v12M26 22v12M17 34h14v8H17zM13 42h22" />
      <path d="M9 20c-2 2 2 4 0 6M39 20c-2 2 2 4 0 6" />
    </>
  ),
  cooler: (
    <>
      <rect x="8" y="5" width="32" height="34" rx="3" />
      <rect x="13" y="10" width="22" height="16" rx="1" />
      <path d="M13 14h22M13 18h22M13 22h22M14 32h6M32 32h2M13 39v4M35 39v4" />
    </>
  ),
  pin: (
    <>
      <path d="M24 44S9 30 9 19a15 15 0 0 1 30 0c0 11-15 25-15 25z" />
      <circle cx="24" cy="19" r="6" />
    </>
  ),
  bulb: (
    <>
      <path d="M18 34c0-6-7-8-7-17a13 13 0 0 1 26 0c0 9-7 11-7 17zM19 39h10M21 44h6M24 34V22M20 18l4 4 4-4" />
    </>
  ),
  tent: (
    <>
      <path d="M24 4v5M4 20C13 19 20 15 24 9c4 6 11 10 20 11zM7 20v23M41 20v23M4 20c0 5 7 5 7 0 0 5 8 5 8 0 0 5 10 5 10 0 0 5 8 5 8 0 0 5 7 5 7 0" />
      <path d="M16 24c0 9-3 14-9 17M32 24c0 9 3 14 9 17" />
    </>
  ),
  spotlight: (
    <>
      <path d="m13 8 20 8-6 15-20-8zM33 16l6 1-6 15-6-1M17 27l-3 13M7 42h15" />
      <path d="M39 9l4-3M42 24h4M42 35l3 3" />
    </>
  ),
  equipment: (
    <>
      <circle cx="24" cy="24" r="6" />
      <path d="m20 5-1 6-4 2-6-2-4 7 5 4v4l-5 4 4 7 6-2 4 2 1 6h8l1-6 4-2 6 2 4-7-5-4v-4l5-4-4-7-6 2-4-2-1-6z" />
    </>
  ),
  fan: (
    <>
      <circle cx="24" cy="24" r="19" />
      <circle cx="24" cy="24" r="3" />
      <path d="M24 21c-6-5-4-12 2-12 5 0 5 7-2 12zM27 25c7-3 12 2 9 7-3 4-9 0-9-7zM21 25c-1 8-8 9-10 4-2-4 4-8 10-4z" />
    </>
  ),
  layers: <path d="m24 6 19 10-19 10L5 16zM5 24l19 10 19-10M5 32l19 10 19-10" />,
  calendar: (
    <>
      <rect x="6" y="9" width="36" height="33" rx="3" />
      <path d="M6 19h36M15 5v8M33 5v8M14 26h4M22 26h4M30 26h4M14 34h4M22 34h4M30 34h4" />
    </>
  ),
  phone: (
    <path d="M15 6 8 9c-2 16 15 33 31 31l3-7-9-6-5 4c-5-2-9-6-11-11l4-5z" />
  ),
  mail: (
    <>
      <rect x="5" y="10" width="38" height="28" rx="3" />
      <path d="m6 13 18 14 18-14" />
    </>
  ),
  instagram: (
    <>
      <rect x="6" y="6" width="36" height="36" rx="10" />
      <circle cx="24" cy="24" r="8.5" />
      <path d="M34 14h.02" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof paths;

export function Icon({
  name,
  className = "size-12",
  strokeWidth = 2,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {paths[name]}
    </svg>
  );
}
