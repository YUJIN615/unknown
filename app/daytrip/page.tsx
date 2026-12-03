"use client";

import Link from "next/link";
import { Fragment, useState } from "react";
import RegionPicker from "@/components/RegionPicker";
import StopList from "@/components/StopList";
import Ticket from "@/components/Ticket";
import Icon from "@/components/Icon";
import VarietySlider from "@/components/VarietySlider";
import { buildCourses, distKm, fbKey, personaOf } from "@/lib/engine";
import { REGION_NAMES } from "@/lib/meta";
import { useFeedback, useSavedCourses, useVariety } from "@/lib/prefs";
import type { Course, SavedCourse, Stop } from "@/lib/types";
import { useProfile } from "@/lib/useProfile";

const COURSE_TIMES: [string, string][] = [
  ["10:30", "오전"],
  ["12:30", "점심"],
  ["14:30", "오후"],
  ["16:30", "카페"],
  ["18:00", "저녁"],
];

function toStops(course: Course): Stop[] {
  return course.stops.map((spot, i) => {
    let label = COURSE_TIMES[i]?.[1] ?? "";
    if (i >= 3 && spot.cat === "night") label = "밤"; // 저녁 슬롯에 야시장·포차가 오면
    if (i === 3 && spot.cat !== "cafe") label = "쉼표"; // 카페 소진 시 가벼운 산책·전시 대체
    return {
      time: COURSE_TIMES[i]?.[0] ?? "",
      label,
      spot,
      dist: i > 0 ? (distKm(course.stops[i - 1], spot) ?? undefined) : undefined,
    };
  });
}

export default function DaytripPage() {
  const [profile, , loaded] = useProfile();
  const [region, setRegion] = useState(REGION_NAMES[0]);
  const [areas, setAreas] = useState<string[]>([]);
  const [courses, setCourses] = useState<Course[] | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [feedback] = useFeedback();
  const [variety] = useVariety();
  const [savedCourses, toggleCourse] = useSavedCourses();

  const toSaved = (c: Course): SavedCourse => ({
    id: `${Date.now()}-${c.title}`,
    title: c.title,
    region,
    why: c.why,
    stops: c.stops.map((s) => ({ key: fbKey(s), name: s.name, area: s.area })),
    savedAt: new Date().toISOString(),
  });
  const isSaved = (c: Course) => {
    const sig = c.stops.map((s) => fbKey(s)).join("|");
    return savedCourses.some((sc) => sc.stops.map((s) => s.key).join("|") === sig);
  };

  if (!loaded) return null;
  if (!profile) {
    return (
      <Ticket head="당일치기 코스" punch>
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
  const reset = () => {
    setCourses(null);
    setOpen(null);
  };

  return (
    <>
      <Link className="back-link" href="/">
        ← 홈으로
      </Link>
      <div className="mt10">
        <Ticket head="당일치기 코스" right={persona.name} punch>
          <RegionPicker
            region={region}
            areas={areas}
            onRegion={(r) => {
              setRegion(r);
              setAreas([]);
              reset();
            }}
            onAreas={(a) => {
              setAreas(a);
              reset();
            }}
          />
          <VarietySlider />
          <button
            className="btn-primary"
            type="button"
            onClick={() => {
              setCourses(buildCourses(region, areas, profile, { feedback, variety }));
              setOpen(null);
            }}
          >
            {courses ? <>코스 다시 뽑기 <Icon name="refresh" /></> : "하루 코스 3개 추천받기 →"}
          </button>

          {courses?.map((c) => {
            const expanded = open === c.title;
            return (
              <div
                className="course clickable"
                key={c.title}
                role="button"
                tabIndex={0}
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? null : c.title)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setOpen(expanded ? null : c.title);
                  }
                }}
              >
                <h4>
                  {c.title}
                  <span className="course-toggle">{expanded ? "접기 ▴" : "자세히 보기 ▾"}</span>
                </h4>
                <div className="course-route">
                  {c.stops.map((s, i) => (
                    <Fragment key={s.name}>
                      {i > 0 && <span className="arrow">→</span>}
                      <span>{s.name}</span>
                    </Fragment>
                  ))}
                </div>
                <p className="why">
                  {c.why} <span className="areas">({[...new Set(c.stops.map((s) => s.area))].join(" · ")})</span>
                </p>
                {expanded && (
                  <div
                    className="course-detail"
                    role="presentation"
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => e.stopPropagation()}
                  >
                    <StopList stops={toStops(c)} />
                    <button
                      className={`fb-btn${isSaved(c) ? " on" : ""}`}
                      type="button"
                      style={{ marginTop: 10 }}
                      onClick={() => toggleCourse(toSaved(c))}
                    >
                      <Icon name="bookmark" /> {isSaved(c) ? "코스 저장됨 (누르면 해제)" : "이 코스 저장"}
                    </button>
                    <p className="muted hint" style={{ margin: "8px 0 0" }}>
                      장소를 누르면 사진·소개·지도 링크를 볼 수 있어요.
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </Ticket>
      </div>
    </>
  );
}
