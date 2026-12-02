"use client";

import Link from "next/link";
import { useState } from "react";
import SpotModal from "@/components/SpotModal";
import Ticket from "@/components/Ticket";
import { fbKey } from "@/lib/engine";
import { CAT_LABELS } from "@/lib/meta";
import { useBookmarks } from "@/lib/prefs";
import { SPOTS } from "@/lib/spots";
import type { Spot } from "@/lib/types";

export default function SavedPlacesPage() {
  const [bookmarks] = useBookmarks();
  const [selected, setSelected] = useState<Spot | null>(null);

  const byKey = new Map(SPOTS.map((s) => [fbKey(s), s]));
  const spots = bookmarks.map((k) => byKey.get(k)).filter((s): s is Spot => !!s);
  const missing = bookmarks.length - spots.length;

  return (
    <>
      <Link className="back-link" href="/saved">
        ← 저장으로
      </Link>
      <div className="mt10">
        <Ticket head="저장한 장소" right={`${spots.length}곳`} punch>
          {spots.length === 0 ? (
            <p className="muted">
              아직 저장한 장소가 없어요. 일정이나 코스에서 장소를 눌러 상세를 열고 🔖 저장을 눌러보세요.
            </p>
          ) : (
            spots.map((spot) => (
              <button className="stop" type="button" key={fbKey(spot)} onClick={() => setSelected(spot)}>
                <span className="stop-body">
                  <span className="stop-cat">
                    {spot.region} · {spot.area} · {CAT_LABELS[spot.cat]} · {"₩".repeat(spot.cost)}
                  </span>
                  <strong className="stop-name">{spot.name}</strong>
                  <span className="stop-desc">{spot.desc}</span>
                </span>
                <span className="stop-more" aria-hidden="true">
                  ›
                </span>
              </button>
            ))
          )}
          {missing > 0 && (
            <p className="muted hint" style={{ margin: "10px 0 0" }}>
              데이터 재수집으로 찾을 수 없게 된 {missing}곳은 표시하지 않았어요.
            </p>
          )}
        </Ticket>
      </div>
      {selected && <SpotModal spot={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
