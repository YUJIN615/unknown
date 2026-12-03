import type { CSSProperties, ReactNode } from "react";

/** 단색 라인 아이콘 세트 (24x24 stroke, currentColor) */
const PATHS: Record<string, ReactNode> = {
  // 컨셉
  leaf: (
    <>
      <path d="M11 20A7 7 0 0 1 4 13C4 8 9 3.5 20 4c.6 11-4 16-9 16z" />
      <path d="M6.5 19C8.5 14 11.5 10.5 16 8" />
    </>
  ),
  bowl: (
    <>
      <path d="M4 11h16a8 8 0 0 1-16 0z" />
      <path d="M9 7V4.5M13 7V3.5M17 7V5" />
    </>
  ),
  palette: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18h1.8a2 2 0 0 0 .2-4h-1a2 2 0 0 1 0-4h4a4 4 0 0 0 4-4c0-3.5-4-6-9-6z" />
      <circle cx="7.2" cy="10.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="10" cy="6.8" r="1" fill="currentColor" stroke="none" />
      <circle cx="14.8" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  wave: (
    <>
      <path d="M2 13c2-3 4-3 6 0s4 3 6 0 4-3 8 0" />
      <path d="M2 18c2-3 4-3 6 0s4 3 6 0 4-3 8 0" />
    </>
  ),
  camera: (
    <>
      <path d="M3 8.5A1.5 1.5 0 0 1 4.5 7H8l1.5-3h5L16 7h3.5A1.5 1.5 0 0 1 21 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z" />
      <circle cx="12" cy="13" r="4" />
    </>
  ),
  // 성향 축
  zap: <path d="M13 2 4 14h6l-1 8 9-12h-6z" />,
  sofa: (
    <>
      <path d="M6 11V8a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3" />
      <path d="M4 11a2 2 0 0 1 2 2v1h12v-1a2 2 0 0 1 4 0v3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z" />
      <path d="M6 18v2M18 18v2" />
    </>
  ),
  half: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3v18" />
    </>
  ),
  tree: (
    <>
      <path d="M12 2 7 9h3l-4 6h4.5" />
      <path d="M12 2l5 7h-3l4 6h-4.5" />
      <path d="M12 15v7" />
    </>
  ),
  home: (
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
    </>
  ),
  shuffle: (
    <>
      <path d="M16 3h5v5" />
      <path d="M4 20 21 3" />
      <path d="M21 16v5h-5" />
      <path d="M15 15l6 6" />
      <path d="M4 4l5 5" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2 20c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5" />
      <circle cx="17.5" cy="9.5" r="2.8" />
      <path d="M16.5 15.2c2.6.4 4.4 1.8 5.5 4.3" />
    </>
  ),
  headphones: (
    <>
      <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
      <rect x="3" y="14" width="4" height="6" rx="1.5" />
      <rect x="17" y="14" width="4" height="6" rx="1.5" />
    </>
  ),
  card: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="2" />
      <path d="M2.5 10h19" />
    </>
  ),
  coin: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 9l1.7 6 1.8-5 1.8 5 1.7-6" />
      <path d="M8 12.5h8" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5 13 13.5l-5 2 2.5-5z" />
    </>
  ),
  check: <path d="M4.5 12.5l5 5 10-11" />,
  // 동작
  dice: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <circle cx="8.8" cy="8.8" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="15.2" cy="8.8" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="8.8" cy="15.2" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="15.2" cy="15.2" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 11a8 8 0 1 0-2.4 6.4" />
      <path d="M20 5v6h-6" />
    </>
  ),
  bookmark: <path d="M6 3h12v18l-6-4.5L6 21z" />,
  trash: (
    <>
      <path d="M4 7h16" />
      <path d="M9 7V4h6v3" />
      <path d="M6.5 7l1 13h9l1-13" />
      <path d="M10 11v6M14 11v6" />
    </>
  ),
  up: (
    <>
      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.3a2 2 0 0 0 2-1.7l1.4-9a2 2 0 0 0-2-2.3z" />
      <path d="M7 11H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" />
    </>
  ),
  down: (
    <>
      <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.7a2 2 0 0 0-2 1.7l-1.4 9a2 2 0 0 0 2 2.3z" />
      <path d="M17 13h3a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-3" />
    </>
  ),
  map: (
    <>
      <path d="M2 6v15l7-3 6 3 7-3V3l-7 3-6-3z" />
      <path d="M9 3v15M15 6v15" />
    </>
  ),
};

export default function Icon({
  name,
  size = 13,
  style,
}: {
  name: string;
  size?: number;
  style?: CSSProperties;
}) {
  const path = PATHS[name];
  if (!path) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ verticalAlign: "-2px", ...style }}
    >
      {path}
    </svg>
  );
}
