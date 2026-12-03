"use client";

import Link from "next/link";
import ProfileChips from "@/components/ProfileChips";
import Stamp from "@/components/Stamp";
import Ticket from "@/components/Ticket";
import { personaOf } from "@/lib/engine";
import { useProfile } from "@/lib/useProfile";

const MODES = [
  { href: "/plan", stamp: "여행", tone: "trip", title: "여행 플래너", desc: "지역·기간 고르면 성향 맞춤 일정표를 짜드려요" },
  { href: "/daytrip", stamp: "당일", tone: "day", title: "당일치기 코스", desc: "가볍게 다녀올 하루 코스 3개를 비교해 보세요" },
  { href: "/random", stamp: "랜덤", tone: "", title: "오늘 뭐하지 룰렛", desc: "성향 가중치로 오늘의 활동 하나를 뽑아드려요" },
];

export default function Home() {
  const [profile, , loaded] = useProfile();
  if (!loaded) return null;

  return (
    <>
      <Ticket head="BOARDING PASS" right="NO. 0001" punch>
        {profile ? (
          <>
            <div className="persona tight">
              <p className="muted">내 여행 성향</p>
              <Stamp name={personaOf(profile).name} concept={profile.concept} small />
              <ProfileChips profile={profile} />
            </div>
            <span className="profile-links">
              <Link className="back-link" href="/quiz">
                성향 테스트 다시 하기
              </Link>
              <Link className="back-link" href="/setup">
                취향 직접 수정
              </Link>
            </span>
          </>
        ) : (
          <>
            <h2>먼저, 취향부터 알려주세요</h2>
            <p className="muted" style={{ margin: "8px 0 16px" }}>
              결과에 따라 모든 추천이 달라져요. 두 방법 중 편한 쪽으로 시작하세요.
            </p>
            <Link href="/quiz">
              <button className="btn-primary" type="button">
                성향 테스트로 알아보기 →
              </button>
            </Link>
            <Link href="/setup">
              <button className="btn-start-direct" type="button">
                직접 취향 선택하기 →
              </button>
            </Link>
            <p className="muted hint" style={{ margin: "10px 0 0", textAlign: "center" }}>
              테스트는 질문 6개(약 30초), 직접 선택은 항목을 바로 고르는 방식이에요.
            </p>
          </>
        )}
      </Ticket>

      <div className="modes">
        {MODES.map((m) => (
          <Link key={m.href} href={m.href} className={`mode-card ticket${profile ? "" : " disabled"}`}>
            <span className={`mode-stamp${m.tone ? ` ${m.tone}` : ""}`}>{m.stamp}</span>
            <span>
              <h3>{m.title}</h3>
              <p>{m.desc}</p>
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
