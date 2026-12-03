"use client";

import { useId } from "react";
import type { ConceptKey } from "@/lib/types";

/** 컨셉별 잉크색 */
const COLORS: Record<ConceptKey, string> = {
  heal: "#2f7a52",
  food: "#e4532c",
  art: "#8a4f7d",
  act: "#2f6b8f",
  photo: "#a8821f",
};

/** 빈티지 여행 스탬프 (모서리 파인 프레임 + 이중 테두리 + 잉크 질감) */
export default function Stamp({
  name,
  concept,
  small = false,
}: {
  name: string;
  concept: ConceptKey;
  small?: boolean;
}) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const color = COLORS[concept] ?? "#e4532c";
  const width = small ? 180 : 235;
  const long = name.length >= 7;
  const now = new Date();
  const date = `${now.toLocaleDateString("en-US", { month: "short" }).toUpperCase()} ${now.getFullYear()}`;

  return (
    <span className="stamp-wrap" style={{ color }}>
      <svg
        width={width}
        height={Math.round(width * 0.45)}
        viewBox="0 0 290 130"
        role="img"
        aria-label={`성향 스탬프: ${name}`}
        fontFamily="var(--fd), 'Apple SD Gothic Neo', sans-serif"
      >
        <defs>
          <filter id={`g${id}`} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.38" numOctaves="3" seed="11" result="n" />
            <feComponentTransfer in="n" result="a">
              <feFuncA type="table" tableValues="0.1 0.75 1 1" />
            </feComponentTransfer>
            <feComposite in="SourceGraphic" in2="a" operator="in" />
          </filter>
        </defs>
        <g filter={`url(#g${id})`}>
          {/* 모서리가 파인 바깥 프레임 + 안쪽 가는 테두리 */}
          <path
            d="M 17 5 H 273 A 9 9 0 0 0 285 17 V 113 A 9 9 0 0 0 273 125 H 17 A 9 9 0 0 0 5 113 V 17 A 9 9 0 0 0 17 5 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
          />
          <rect x="14" y="14" width="262" height="102" fill="none" stroke="currentColor" strokeWidth="1" />
          {/* 상단: 비행기 + DEPARTURE 행 */}
          <path d="M28 36 l11-4 -6 10 -1.5-4z" fill="currentColor" />
          <text x="145" y="36" textAnchor="middle" fontSize="9" letterSpacing="3" fill="currentColor" fontWeight="500">
            {`DEPARTURE · ${date}`}
          </text>
          <path d="M262 36 l-11 4 6-10 1.5 4z" fill="currentColor" />
          {/* 중앙: 페르소나 이름 */}
          <text
            x="145"
            y={long ? 74 : 76}
            textAnchor="middle"
            fontSize={long ? 25 : 30}
            fontWeight="700"
            letterSpacing={long ? 1.5 : 3}
            fill="currentColor"
          >
            {name}
          </text>
          {/* 하단: 점선 + UNKNOWN DAY */}
          <line x1="32" y1="97" x2="78" y2="97" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          <text x="145" y="101" textAnchor="middle" fontSize="9" letterSpacing="3.5" fill="currentColor" fontWeight="500">
            UNKNOWN DAY
          </text>
          <line x1="212" y1="97" x2="258" y2="97" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        </g>
      </svg>
    </span>
  );
}
