import type { ReactNode } from "react";

/** iOS の記号風の線アイコン（24×24、currentColor で描画） */
export type IconName =
  | "home"
  | "books"
  | "compose"
  | "repeat"
  | "doc"
  | "chart"
  | "calendar"
  | "sliders"
  | "person"
  | "close"
  | "info"
  | "warn"
  | "check"
  | "error";

const PATHS: Record<IconName, ReactNode> = {
  home: (
    <>
      <path d="M3.5 10.6 12 3.8l8.5 6.8" />
      <path d="M5.8 9v10.2a1.3 1.3 0 0 0 1.3 1.3h3.4v-5.6h3v5.6h3.4a1.3 1.3 0 0 0 1.3-1.3V9" />
    </>
  ),
  books: (
    <>
      <rect x="2.5" y="4" width="4.4" height="16.5" rx="1.2" />
      <rect x="8.4" y="4" width="4.4" height="16.5" rx="1.2" />
      <path d="m15.2 5.6 3.6-.9a1 1 0 0 1 1.2.7l3.4 13.6a1 1 0 0 1-.7 1.2l-3.6.9a1 1 0 0 1-1.2-.7L14.5 6.8a1 1 0 0 1 .7-1.2z" transform="translate(-0.8 0)" />
    </>
  ),
  compose: (
    <>
      <path d="M11.5 4.5H6.8a2.3 2.3 0 0 0-2.3 2.3v10.4a2.3 2.3 0 0 0 2.3 2.3h10.4a2.3 2.3 0 0 0 2.3-2.3v-4.7" />
      <path d="M17.6 3.6a2 2 0 0 1 2.8 2.8l-7.6 7.6-3.6.9.9-3.6z" />
    </>
  ),
  repeat: (
    <>
      <path d="M4.5 11.2V10a4 4 0 0 1 4-4h11" />
      <path d="m16.5 3 3 3-3 3" />
      <path d="M19.5 12.8V14a4 4 0 0 1-4 4h-11" />
      <path d="m7.5 21-3-3 3-3" />
    </>
  ),
  doc: (
    <>
      <path d="M13.5 3.5H7.3A1.8 1.8 0 0 0 5.5 5.3v13.4a1.8 1.8 0 0 0 1.8 1.8h9.4a1.8 1.8 0 0 0 1.8-1.8V8.5z" />
      <path d="M13.5 3.5v5h5" />
      <path d="M8.8 12.8h6.4M8.8 16.3h6.4" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20.5h16" />
      <rect x="5.5" y="12" width="3" height="5.5" rx="1" />
      <rect x="10.5" y="8" width="3" height="9.5" rx="1" />
      <rect x="15.5" y="4.5" width="3" height="13" rx="1" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.8" y="5.2" width="16.4" height="15.3" rx="2.6" />
      <path d="M3.8 10h16.4M8.3 3.2v3.6M15.7 3.2v3.6" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 17.2h.01M12 17.2h.01" strokeWidth="2.4" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 7h8.5M17.5 7H20M4 17h2.5M11.5 17H20" />
      <circle cx="15" cy="7" r="2.5" />
      <circle cx="9" cy="17" r="2.5" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <circle cx="12" cy="10" r="3.1" />
      <path d="M6.4 18.3a6.6 6.6 0 0 1 11.2 0" />
    </>
  ),
  close: <path d="M7 7l10 10M17 7 7 17" />,
  info: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="M12 11v5.2" />
      <path d="M12 7.7v.01" strokeWidth="2.6" />
    </>
  ),
  warn: (
    <>
      <path d="M10.4 4.6 3.1 17.3a1.9 1.9 0 0 0 1.6 2.8h14.6a1.9 1.9 0 0 0 1.6-2.8L13.6 4.6a1.9 1.9 0 0 0-3.2 0z" />
      <path d="M12 9.6v4" />
      <path d="M12 16.9v.01" strokeWidth="2.6" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="m8.2 12.4 2.6 2.6 5-5.4" />
    </>
  ),
  error: (
    <>
      <circle cx="12" cy="12" r="8.8" />
      <path d="m9.2 9.2 5.6 5.6M14.8 9.2l-5.6 5.6" />
    </>
  ),
};

export function Icon({ name, className = "h-6 w-6", strokeWidth = 1.8, filled = false }: { name: IconName; className?: string; strokeWidth?: number; filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      fillOpacity={filled ? 0.16 : undefined}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {PATHS[name]}
    </svg>
  );
}
