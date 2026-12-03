"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Ticket from "@/components/Ticket";
import Icon from "@/components/Icon";
import { CONCEPTS, QUESTIONS } from "@/lib/meta";
import type { ConceptKey, Profile, QuestionKey } from "@/lib/types";
import { useProfile } from "@/lib/useProfile";

export default function QuizPage() {
  const router = useRouter();
  const [, setProfile] = useProfile();
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<Record<QuestionKey, number>>>({});

  const total = QUESTIONS.length + 1; // 마지막은 컨셉 선택
  const bars = Array.from({ length: total }, (_, k) => (
    <span key={k} className={k <= qIndex ? "on" : ""} />
  ));

  const back = () => {
    if (qIndex === 0) router.push("/");
    else setQIndex((i) => i - 1);
  };

  const finish = (concept: ConceptKey) => {
    const p: Profile = {
      energy: answers.energy ?? 0,
      outdoor: answers.outdoor ?? 0,
      social: answers.social ?? -1,
      novelty: answers.novelty ?? -1,
      budget: answers.budget ?? 1,
      concept,
    };
    setProfile(p);
    router.push("/result");
  };

  if (qIndex < QUESTIONS.length) {
    const q = QUESTIONS[qIndex];
    return (
      <Ticket head="성향 검사" right={`Q${qIndex + 1} / ${total}`} punch>
        <div className="progress">{bars}</div>
        <p className="q-title">{q.q}</p>
        <div className="choices">
          {q.choices.map((c) => (
            <button
              key={c.t}
              type="button"
              onClick={() => {
                setAnswers((a) => ({ ...a, [q.key]: c.v }));
                setQIndex((i) => i + 1);
              }}
            >
              <b>{c.t}</b>
              <span>{c.s}</span>
            </button>
          ))}
        </div>
        <div className="btn-row">
          <button className="back-link" type="button" onClick={back}>
            ← 이전
          </button>
        </div>
      </Ticket>
    );
  }

  return (
    <Ticket head="성향 검사" right={`Q${total} / ${total}`} punch>
      <div className="progress">{bars}</div>
      <p className="q-title">마지막! 이번 시즌의 컨셉을 하나 고른다면?</p>
      <div className="concept-grid">
        {(Object.entries(CONCEPTS) as [ConceptKey, { label: string; icon: string }][]).map(([k, c]) => (
          <button key={k} type="button" onClick={() => finish(k)}>
            <span className="emo"><Icon name={c.icon} size={26} /></span>
            <b>{c.label}</b>
          </button>
        ))}
      </div>
      <div className="btn-row">
        <button className="back-link" type="button" onClick={back}>
          ← 이전
        </button>
      </div>
    </Ticket>
  );
}
