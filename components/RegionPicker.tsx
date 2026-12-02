"use client";

import { REGIONS, REGION_NAMES } from "@/lib/meta";

/** 권역 + 세부 지역(복수 선택) 선택기. areas가 빈 배열이면 "전체" */
export default function RegionPicker({
  region,
  areas,
  onRegion,
  onAreas,
}: {
  region: string;
  areas: string[];
  onRegion: (r: string) => void;
  onAreas: (a: string[]) => void;
}) {
  const toggle = (a: string) =>
    onAreas(areas.includes(a) ? areas.filter((x) => x !== a) : [...areas, a]);

  return (
    <>
      <div className="field">
        <label>권역</label>
        <div className="seg">
          {REGION_NAMES.map((r) => (
            <button key={r} type="button" className={r === region ? "on" : ""} onClick={() => onRegion(r)}>
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="field">
        <label>세부 지역 (여러 개 선택 가능)</label>
        <div className="seg sub">
          <button type="button" className={areas.length === 0 ? "on" : ""} onClick={() => onAreas([])}>
            전체
          </button>
          {REGIONS[region].map((a) => (
            <button
              key={a}
              type="button"
              className={areas.includes(a) ? "on" : ""}
              aria-pressed={areas.includes(a)}
              onClick={() => toggle(a)}
            >
              {a}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
