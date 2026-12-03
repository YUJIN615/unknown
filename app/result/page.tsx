"use client";

import Link from "next/link";
import ProfileChips from "@/components/ProfileChips";
import Stamp from "@/components/Stamp";
import Ticket from "@/components/Ticket";
import { personaOf } from "@/lib/engine";
import { useProfile } from "@/lib/useProfile";

export default function ResultPage() {
  const [profile, , loaded] = useProfile();
  if (!loaded) return null;

  if (!profile) {
    return (
      <Ticket head="검사 결과" punch>
        <p className="muted">아직 성향 테스트 결과가 없어요.</p>
        <Link href="/quiz">
          <button className="btn-primary mt14" type="button">
            성향 테스트 하러 가기 →
          </button>
        </Link>
      </Ticket>
    );
  }

  const persona = personaOf(profile);
  return (
    <Ticket head="검사 결과" right={new Date().toLocaleDateString("ko-KR")} punch>
      <div className="persona">
        <p className="muted">당신의 여행 성향은</p>
        <Stamp name={persona.name} concept={profile.concept} />
        <p className="persona-desc">{persona.desc}</p>
        <ProfileChips profile={profile} />
      </div>
      <Link href="/">
        <button className="btn-primary mt14" type="button">
          이 성향으로 추천받기 →
        </button>
      </Link>
    </Ticket>
  );
}
