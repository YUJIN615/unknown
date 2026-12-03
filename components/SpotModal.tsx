"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";
import { fbKey } from "@/lib/engine";
import { CAT_LABELS, CONCEPTS } from "@/lib/meta";
import { useBookmarks, useFeedback } from "@/lib/prefs";
import type { Spot } from "@/lib/types";

interface Detail {
  overview?: string;
  tel?: string;
  homepage?: string;
  addr?: string;
}

type FetchState = "idle" | "loading" | "error" | "done";

export default function SpotModal({ spot, onClose }: { spot: Spot; onClose: () => void }) {
  const [detail, setDetail] = useState<Detail | null>(null);
  const [state, setState] = useState<FetchState>("idle");
  const [feedback, setFeedback] = useFeedback();
  const [bookmarks, toggleBookmark] = useBookmarks();
  const key = fbKey(spot);
  const fb = feedback[key];
  const saved = bookmarks.includes(key);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (!spot.contentId) return;
    let alive = true;
    setState("loading");
    fetch(`/api/spot/${spot.contentId}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: Detail) => {
        if (alive) {
          setDetail(d);
          setState("done");
        }
      })
      .catch(() => {
        if (alive) setState("error");
      });
    return () => {
      alive = false;
    };
  }, [spot.contentId]);

  // 좌표가 있으면 정확한 위치에 핀을 찍고, 없으면 "지역 + 이름"으로 검색해 일치율을 높인다
  const searchQuery = `${spot.region.split("·")[0]} ${spot.name}`;
  const mapHref =
    spot.lat != null && spot.lng != null
      ? `https://map.kakao.com/link/map/${encodeURIComponent(spot.name)},${spot.lat},${spot.lng}`
      : `https://map.kakao.com/link/search/${encodeURIComponent(searchQuery)}`;

  return (
    <div className="overlay" onClick={onClose} role="presentation">
      <div
        className="modal ticket"
        role="dialog"
        aria-modal="true"
        aria-label={spot.name}
        onClick={(e) => e.stopPropagation()}
      >
        {spot.img && (
          // TourAPI 이미지는 외부 호스트라 next/image 대신 일반 img 사용
          // eslint-disable-next-line @next/next/no-img-element
          <img className="modal-img" src={spot.img} alt={spot.name} />
        )}
        <div className="ticket-body">
          <h3 className="modal-title">{spot.name}</h3>
          <div className="trait-row left">
            <span className="chip gold">{spot.area}</span>
            <span className="chip">{CAT_LABELS[spot.cat]}</span>
            <span className="chip">{"₩".repeat(spot.cost)}</span>
            {spot.tags.map((t) => (
              <span className="chip" key={t}>
                <Icon name={CONCEPTS[t].icon} /> {CONCEPTS[t].label}
              </span>
            ))}
          </div>
          <p className="muted mt10">{detail?.addr ?? spot.desc}</p>

          {state === "loading" && <p className="muted mt10">상세 정보 불러오는 중…</p>}
          {state === "error" && (
            <p className="muted mt10">상세 정보를 불러오지 못했어요. API 키와 네트워크를 확인해 주세요.</p>
          )}
          {detail?.overview && <p className="detail-overview">{detail.overview}</p>}
          {detail?.tel && <p className="muted mt10">전화 {detail.tel}</p>}

          <div className="fb-row">
            <button
              type="button"
              className={`fb-btn${fb === 1 ? " on" : ""}`}
              aria-pressed={fb === 1}
              onClick={() => setFeedback(key, fb === 1 ? 0 : 1)}
            >
              <Icon name="up" /> 좋아요
            </button>
            <button
              type="button"
              className={`fb-btn down${fb === -1 ? " on" : ""}`}
              aria-pressed={fb === -1}
              onClick={() => setFeedback(key, fb === -1 ? 0 : -1)}
            >
              <Icon name="down" /> 별로예요
            </button>
            <button
              type="button"
              className={`fb-btn${saved ? " on" : ""}`}
              aria-pressed={saved}
              onClick={() => toggleBookmark(key)}
            >
              <Icon name="bookmark" /> {saved ? "저장됨" : "저장"}
            </button>
          </div>
          <p className="muted hint" style={{ margin: "6px 0 0" }}>
            좋아요한 곳은 더 자주, 별로예요한 곳은 거의 추천되지 않아요.
          </p>

          <div className="btn-row">
            <a href={mapHref} target="_blank" rel="noreferrer">
              <button type="button">카카오맵에서 보기</button>
            </a>
            {detail?.homepage && (
              <a href={detail.homepage} target="_blank" rel="noreferrer">
                <button type="button">홈페이지</button>
              </a>
            )}
          </div>
          <button className="btn-primary mt14" type="button" onClick={onClose}>
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}
