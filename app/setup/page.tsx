"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Ticket from "@/components/Ticket";
import Icon from "@/components/Icon";
import { CONCEPTS } from "@/lib/meta";
import type { ConceptKey, Profile } from "@/lib/types";
import { useProfile } from "@/lib/useProfile";

interface Opt {
  label: string;
  v: number;
}

function Seg({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Opt[];
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="field">
      <label>{label}</label>
      <div className="seg">
        {options.map((o) => (
          <button key={o.label} type="button" className={o.v === value ? "on" : ""} onClick={() => onChange(o.v)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function SetupPage() {
  const router = useRouter();
  const [profile, setProfile, loaded] = useProfile();

  const [concept, setConcept] = useState<ConceptKey | null>(null);
  const [energy, setEnergy] = useState(0);
  const [outdoor, setOutdoor] = useState(0);
  const [social, setSocial] = useState(-1);
  const [novelty, setNovelty] = useState(-1);
  const [budget, setBudget] = useState(1);
  const [init, setInit] = useState(false);

  // 기존 프로필이 있으면 그 값으로 미리 채워서 "취향 수정" 용도로도 쓴다
  useEffect(() => {
    if (loaded && !init) {
      if (profile) {
        setConcept(profile.concept);
        setEnergy(profile.energy);
        setOutdoor(profile.outdoor);
        setSocial(profile.social);
        setNovelty(profile.novelty);
        setBudget(profile.budget);
      }
      setInit(true);
    }
  }, [loaded, init, profile]);

  if (!loaded || !init) return null;

  const save = () => {
    if (!concept) return;
    const p: Profile = { energy, outdoor, social, novelty, budget, concept };
    setProfile(p);
    router.push("/result");
  };

  return (
    <Ticket head="취향 직접 선택" right="DIRECT" punch>
      <p className="muted" style={{ margin: "0 0 16px" }}>
        테스트 없이 바로 고르는 방식이에요. 언제든 다시 바꿀 수 있어요.
      </p>

      <div className="field">
        <label>컨셉 (필수)</label>
        <div className="seg">
          {(Object.entries(CONCEPTS) as [ConceptKey, { label: string; icon: string }][]).map(([k, c]) => (
            <button key={k} type="button" className={concept === k ? "on" : ""} onClick={() => setConcept(k)}>
              <Icon name={c.icon} /> {c.label}
            </button>
          ))}
        </div>
      </div>

      <Seg
        label="일정 스타일"
        value={energy}
        onChange={setEnergy}
        options={[
          { label: "새벽부터 풀일정", v: 2 },
          { label: "컨디션 따라", v: 0 },
          { label: "느긋하게", v: -2 },
        ]}
      />
      <Seg
        label="장소 취향"
        value={outdoor}
        onChange={setOutdoor}
        options={[
          { label: "야외", v: 2 },
          { label: "반반", v: 0 },
          { label: "실내", v: -2 },
        ]}
      />
      <Seg
        label="동행"
        value={social}
        onChange={setSocial}
        options={[
          { label: "혼자·단짝", v: -1 },
          { label: "여럿이", v: 1 },
        ]}
      />
      <Seg
        label="새로움"
        value={novelty}
        onChange={setNovelty}
        options={[
          { label: "안 가본 곳 개척", v: 1 },
          { label: "검증된 곳 위주", v: -1 },
        ]}
      />
      <Seg
        label="예산"
        value={budget}
        onChange={setBudget}
        options={[
          { label: "가성비", v: 1 },
          { label: "플렉스", v: 3 },
        ]}
      />

      <button className="btn-primary" type="button" disabled={!concept} onClick={save} style={!concept ? { opacity: 0.5 } : undefined}>
        {concept ? "이 취향으로 저장 →" : "컨셉을 골라주세요"}
      </button>
      <div className="btn-row">
        <button className="back-link" type="button" onClick={() => router.push("/")}>
          ← 홈으로
        </button>
      </div>
    </Ticket>
  );
}
