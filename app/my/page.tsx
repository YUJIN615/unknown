"use client";

import Link from "next/link";
import { useState } from "react";
import ProfileChips from "@/components/ProfileChips";
import Stamp from "@/components/Stamp";
import Ticket from "@/components/Ticket";
import Icon from "@/components/Icon";
import VarietySlider from "@/components/VarietySlider";
import { personaOf } from "@/lib/engine";
import { clearAllPrefs, useBookmarks, useFeedback, useSavedCourses } from "@/lib/prefs";
import { useProfile } from "@/lib/useProfile";

export default function MyPage() {
  const [profile, setProfile, loaded] = useProfile();
  const [feedback] = useFeedback();
  const [bookmarks] = useBookmarks();
  const [courses] = useSavedCourses();
  const [confirmReset, setConfirmReset] = useState(false);

  if (!loaded) return null;

  const likes = Object.values(feedback).filter((v) => v === 1).length;
  const dislikes = Object.values(feedback).filter((v) => v === -1).length;

  const reset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    clearAllPrefs();
    setProfile(null);
    setConfirmReset(false);
  };

  return (
    <>
      <Ticket head="마이페이지" right="MY TICKET" punch>
        {profile ? (
          <div className="persona tight">
            <p className="muted">내 여행 성향</p>
            <Stamp name={personaOf(profile).name} concept={profile.concept} small />
            <ProfileChips profile={profile} />
            <span className="profile-links" style={{ justifyContent: "center", marginTop: 10 }}>
              <Link className="back-link" href="/quiz">
                성향 테스트 다시 하기
              </Link>
              <Link className="back-link" href="/setup">
                취향 직접 수정
              </Link>
            </span>
          </div>
        ) : (
          <>
            <p className="muted">아직 성향 프로필이 없어요.</p>
            <Link href="/quiz">
              <button className="btn-primary mt14" type="button">
                성향 테스트 하러 가기 →
              </button>
            </Link>
          </>
        )}
      </Ticket>

      <Ticket head="추천 설정" right="TUNE">
        <VarietySlider />
      </Ticket>

      <Ticket head="내 기록" right="STATS">
        <div className="trait-row left" style={{ justifyContent: "flex-start" }}>
          <span className="chip"><Icon name="up" /> 좋아요 {likes}</span>
          <span className="chip"><Icon name="down" /> 별로예요 {dislikes}</span>
          <span className="chip"><Icon name="bookmark" /> 장소 {bookmarks.length}</span>
          <span className="chip"><Icon name="map" /> 코스 {courses.length}</span>
        </div>
        <Link className="back-link" href="/saved" style={{ display: "inline-block", marginTop: 12 }}>
          저장 목록 보러 가기 →
        </Link>
      </Ticket>

      <Ticket head="데이터 관리" right="RESET">
        <p className="muted" style={{ marginBottom: 12 }}>
          성향 프로필, 좋아요/별로예요, 저장한 장소·코스, 추천 설정이 모두 삭제돼요. 이 기기에만
          저장된 데이터라 복구할 수 없어요.
        </p>
        <button className={confirmReset ? "btn-primary btn-accent" : "btn-ghost"} type="button" onClick={reset} style={{ width: "100%" }}>
          {confirmReset ? "한 번 더 누르면 모두 삭제됩니다" : "모든 데이터 초기화"}
        </button>
        {confirmReset && (
          <button className="back-link mt10" type="button" onClick={() => setConfirmReset(false)}>
            취소
          </button>
        )}
      </Ticket>
    </>
  );
}
