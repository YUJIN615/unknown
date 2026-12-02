"use client";

import { useVariety } from "@/lib/prefs";

export default function VarietySlider() {
  const [variety, setVariety] = useVariety();
  return (
    <div className="field">
      <label htmlFor="variety">추천 스타일</label>
      <div className="variety-row">
        <span className="variety-end">안정</span>
        <input
          id="variety"
          type="range"
          min={0}
          max={100}
          step={5}
          value={Math.round(variety * 100)}
          onChange={(e) => setVariety(Number(e.target.value) / 100)}
        />
        <span className="variety-end">다양</span>
      </div>
      <p className="muted hint" style={{ margin: "6px 0 0" }}>
        안정 쪽일수록 점수 높은 곳 위주로, 다양 쪽일수록 의외의 곳이 섞여요.
      </p>
    </div>
  );
}
