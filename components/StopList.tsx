"use client";

import { useState } from "react";
import SpotModal from "./SpotModal";
import Icon from "./Icon";
import { fbKey } from "@/lib/engine";
import { CAT_LABELS } from "@/lib/meta";
import { useFeedback } from "@/lib/prefs";
import type { Spot, Stop } from "@/lib/types";

export default function StopList({ stops }: { stops: Stop[] }) {
  const [selected, setSelected] = useState<Spot | null>(null);
  const [feedback] = useFeedback();

  return (
    <>
      {stops.map(({ time, label, spot, dist }) => (
        <button className="stop" type="button" key={spot.name} onClick={() => setSelected(spot)}>
          <span className="stop-time">
            {time}
            <br />
            {label}
          </span>
          <span className="stop-body">
            <span className="stop-cat">
              {spot.area} · {CAT_LABELS[spot.cat]} · {"₩".repeat(spot.cost)}
              {dist != null && ` · 이동 약 ${dist < 1 ? "1km 미만" : `${dist.toFixed(1)}km`}`}
            </span>
            <strong className="stop-name">
              {spot.name}
              {feedback[fbKey(spot)] === 1 && <span className="fb-mark"> <Icon name="up" size={11} /></span>}
              {feedback[fbKey(spot)] === -1 && <span className="fb-mark"> <Icon name="down" size={11} /></span>}
            </strong>
            <span className="stop-desc">{spot.desc}</span>
          </span>
          <span className="stop-more" aria-hidden="true">
            ›
          </span>
        </button>
      ))}
      {selected && <SpotModal spot={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
