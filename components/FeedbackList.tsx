"use client";

import Link from "next/link";
import { useState } from "react";
import SpotModal from "./SpotModal";
import Icon from "./Icon";
import Ticket from "./Ticket";
import { ACTIVITIES } from "@/lib/activities";
import { fbKey } from "@/lib/engine";
import { CAT_LABELS, CONCEPTS } from "@/lib/meta";
import { useFeedback } from "@/lib/prefs";
import { SPOTS } from "@/lib/spots";
import type { Spot } from "@/lib/types";

/** 좋아요(1)/별로예요(-1) 목록 — 장소는 상세 모달, 활동은 해제 버튼 */
export default function FeedbackList({ value }: { value: 1 | -1 }) {
  const [feedback, setFeedback] = useFeedback();
  const [selected, setSelected] = useState<Spot | null>(null);

  const byKey = new Map(SPOTS.map((s) => [fbKey(s), s]));
  const actByName = new Map(ACTIVITIES.map((a) => [a.name, a]));

  const keys = Object.entries(feedback)
    .filter(([, v]) => v === value)
    .map(([k]) => k);

  const spotRows = keys.map((k) => byKey.get(k)).filter((s): s is Spot => !!s);
  const actRows = keys.map((k) => actByName.get(k)).filter((a) => !!a);
  const missing = keys.length - spotRows.length - actRows.length;

  const title = value === 1 ? "좋아요" : "별로예요";
  const icon = value === 1 ? "up" : "down";

  return (
    <>
      <Link className="back-link" href="/saved">
        ← 저장으로
      </Link>
      <div className="mt10">
        <Ticket head={title} right={<><Icon name={icon} /> {spotRows.length + actRows.length}</>} punch>
          {spotRows.length + actRows.length === 0 ? (
            <p className="muted">
              아직 {title} 한 항목이 없어요. 장소 상세나 룰렛 결과에서 {title} 버튼을 눌러보세요.
            </p>
          ) : (
            <>
              {spotRows.map((spot) => (
                <button className="stop" type="button" key={fbKey(spot)} onClick={() => setSelected(spot)}>
                  <span className="stop-body">
                    <span className="stop-cat">
                      {spot.region} · {spot.area} · {CAT_LABELS[spot.cat]}
                    </span>
                    <strong className="stop-name">{spot.name}</strong>
                    <span className="stop-desc">{spot.desc}</span>
                  </span>
                  <span className="stop-more" aria-hidden="true">
                    ›
                  </span>
                </button>
              ))}
              {actRows.map((a) => (
                <div className="stop" key={a!.name}>
                  <span className="stop-body">
                    <span className="stop-cat">룰렛 활동</span>
                    <strong className="stop-name">
                      <Icon name={CONCEPTS[a!.tags[0]].icon} /> {a!.name}
                    </strong>
                    <span className="stop-desc">{a!.desc}</span>
                  </span>
                  <button className="fb-btn" type="button" onClick={() => setFeedback(a!.name, 0)} style={{ alignSelf: "center" }}>
                    해제
                  </button>
                </div>
              ))}
            </>
          )}
          {missing > 0 && (
            <p className="muted hint" style={{ margin: "10px 0 0" }}>
              데이터 재수집으로 찾을 수 없게 된 {missing}개 항목은 표시하지 않았어요.
            </p>
          )}
          <p className="muted hint" style={{ margin: "10px 0 0" }}>
            장소는 눌러서 상세에서 해제할 수 있어요.
          </p>
        </Ticket>
      </div>
      {selected && <SpotModal spot={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
