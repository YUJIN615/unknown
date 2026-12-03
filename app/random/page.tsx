"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import Ticket from "@/components/Ticket";
import Icon from "@/components/Icon";
import { CONCEPTS } from "@/lib/meta";
import VarietySlider from "@/components/VarietySlider";
import { personaOf, weightedRandom } from "@/lib/engine";
import { ACTIVITIES } from "@/lib/activities";
import { useFeedback, useVariety } from "@/lib/prefs";
import type { Activity } from "@/lib/types";
import { useProfile } from "@/lib/useProfile";

export default function RandomPage() {
  const [profile, , loaded] = useProfile();
  const [activity, setActivity] = useState<Activity | null>(null);
  const [pureRandom, setPureRandom] = useState(false);
  const [rolling, setRolling] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [feedback, setFeedback] = useFeedback();
  const [variety] = useVariety();
  const fb = activity ? feedback[activity.name] : undefined;

  if (!loaded) return null;
  if (!profile) {
    return (
      <Ticket head="오늘 뭐하지 룰렛" punch>
        <p className="muted">먼저 성향 테스트를 완료해 주세요.</p>
        <Link href="/quiz">
          <button className="btn-primary mt14" type="button">
            성향 테스트 하러 가기 →
          </button>
        </Link>
      </Ticket>
    );
  }

  const roll = () => {
    setRolling(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setActivity(
        pureRandom
          ? ACTIVITIES[Math.floor(Math.random() * ACTIVITIES.length)]
          : weightedRandom(ACTIVITIES, profile, { feedback, variety }),
      );
      setRolling(false);
    }, 220);
  };

  return (
    <>
      <Link className="back-link" href="/">
        ← 홈으로
      </Link>
      <div className="mt10">
        <Ticket head="오늘 뭐하지 룰렛" right={personaOf(profile).name} punch>
          <div className="random-stage">
            <div className={`random-card${rolling ? " rolling" : ""}`}>
              {activity ? (
                <>
                  <span className="emo"><Icon name={CONCEPTS[activity.tags[0]].icon} size={40} /></span>
                  <h3>{activity.name}</h3>
                  <p>{activity.desc}</p>
                </>
              ) : (
                <>
                  <span className="emo"><Icon name="dice" size={40} /></span>
                  <h3>버튼을 누르면 뽑혀요</h3>
                  <p>성향에 맞을수록 자주 나오고, 가끔 의외의 카드도 섞여 있어요.</p>
                </>
              )}
            </div>
            {activity && (
              <div className="fb-row center">
                <button
                  type="button"
                  className={`fb-btn${fb === 1 ? " on" : ""}`}
                  aria-pressed={fb === 1}
                  onClick={() => setFeedback(activity.name, fb === 1 ? 0 : 1)}
                >
                  <Icon name="up" /> 좋아요
                </button>
                <button
                  type="button"
                  className={`fb-btn down${fb === -1 ? " on" : ""}`}
                  aria-pressed={fb === -1}
                  onClick={() => setFeedback(activity.name, fb === -1 ? 0 : -1)}
                >
                  <Icon name="down" /> 별로예요
                </button>
              </div>
            )}
            <button className="btn-primary btn-accent" type="button" onClick={roll}>
              {activity ? "다시 뽑기" : "오늘의 활동 뽑기"} <Icon name="dice" />
            </button>
            <div style={{ textAlign: "left", marginTop: 14 }}>
              <VarietySlider />
            </div>
            <label className="toggle-line">
              <input type="checkbox" checked={pureRandom} onChange={(e) => setPureRandom(e.target.checked)} />
              성향 무시하고 완전 랜덤으로
            </label>
          </div>
        </Ticket>
      </div>
    </>
  );
}
