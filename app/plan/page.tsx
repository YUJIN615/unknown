"use client";

import Link from "next/link";
import { useState } from "react";
import RegionPicker from "@/components/RegionPicker";
import StopList from "@/components/StopList";
import Ticket from "@/components/Ticket";
import Icon from "@/components/Icon";
import VarietySlider from "@/components/VarietySlider";
import { buildItinerary, personaOf } from "@/lib/engine";
import { REGION_NAMES } from "@/lib/meta";
import { useFeedback, useVariety } from "@/lib/prefs";
import type { Stop } from "@/lib/types";
import { useProfile } from "@/lib/useProfile";

interface Plan {
  region: string;
  areas: string[];
  nights: number;
  days: Stop[][];
}

export default function PlanPage() {
  const [profile, , loaded] = useProfile();
  const [region, setRegion] = useState(REGION_NAMES[0]);
  const [areas, setAreas] = useState<string[]>([]);
  const [nights, setNights] = useState(1);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [feedback] = useFeedback();
  const [variety] = useVariety();

  if (!loaded) return null;
  if (!profile) {
    return (
      <Ticket head="여행 플래너" punch>
        <p className="muted">먼저 성향 테스트를 완료해 주세요.</p>
        <Link href="/quiz">
          <button className="btn-primary mt14" type="button">
            성향 테스트 하러 가기 →
          </button>
        </Link>
      </Ticket>
    );
  }

  const persona = personaOf(profile);
  const generate = () =>
    setPlan({ region, areas, nights, days: buildItinerary(region, areas, nights, profile, { feedback, variety }) });

  return (
    <>
      <Link className="back-link" href="/">
        ← 홈으로
      </Link>
      <div className="mt10">
        <Ticket head="여행 플래너" right={persona.name} punch>
          <RegionPicker
            region={region}
            areas={areas}
            onRegion={(r) => {
              setRegion(r);
              setAreas([]);
              setPlan(null);
            }}
            onAreas={(a) => {
              setAreas(a);
              setPlan(null);
            }}
          />
          <div className="field">
            <label>얼마나?</label>
            <div className="seg">
              {[1, 2].map((n) => (
                <button
                  key={n}
                  type="button"
                  className={nights === n ? "on" : ""}
                  onClick={() => {
                    setNights(n);
                    setPlan(null);
                  }}
                >
                  {n}박 {n + 1}일
                </button>
              ))}
            </div>
          </div>
          <VarietySlider />
          <p className="muted hint">세부 지역은 여러 개 고를 수 있어요. 고른 동네 위주로 짜고, 모자라면 같은 권역에서 채워요.</p>
          <button className="btn-primary" type="button" onClick={generate}>
            {plan ? <>일정 다시 짜기 <Icon name="refresh" /></> : "성향 맞춤 일정 만들기 →"}
          </button>
        </Ticket>
      </div>

      {plan && (
        <Ticket
          head={`${plan.areas.length === 0 ? plan.region : `${plan.region} ${plan.areas.join("·")}`} · ${plan.nights}박 ${plan.nights + 1}일`}
          right={`FOR ${persona.name}`}
        >
          {plan.days.map((stops, d) => (
            <div className="day-block" key={d}>
              <span className="day-label">DAY {d + 1}</span>
              <StopList stops={stops} />
            </div>
          ))}
        </Ticket>
      )}
    </>
  );
}
