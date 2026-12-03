"use client";

import Link from "next/link";
import { Fragment, useState } from "react";
import StopList from "@/components/StopList";
import Ticket from "@/components/Ticket";
import Icon from "@/components/Icon";
import { fbKey } from "@/lib/engine";
import { useSavedCourses } from "@/lib/prefs";
import { SPOTS } from "@/lib/spots";
import type { SavedCourse, Stop } from "@/lib/types";

const COURSE_TIMES = ["10:30", "12:30", "14:30", "16:30", "18:00"];
const COURSE_LABELS = ["오전", "점심", "오후", "카페", "저녁"];

export default function SavedCoursesPage() {
  const [courses, , removeCourse] = useSavedCourses();
  const [openCourse, setOpenCourse] = useState<string | null>(null);

  const byKey = new Map(SPOTS.map((s) => [fbKey(s), s]));
  const courseStops = (c: SavedCourse): Stop[] =>
    c.stops
      .map((s, i) => {
        const spot = byKey.get(s.key);
        return spot ? { time: COURSE_TIMES[i] ?? "", label: COURSE_LABELS[i] ?? "", spot } : null;
      })
      .filter((s): s is Stop => !!s);

  return (
    <>
      <Link className="back-link" href="/saved">
        ← 저장으로
      </Link>
      <div className="mt10">
        <Ticket head="저장한 코스" right={`${courses.length}개`} punch>
          {courses.length === 0 ? (
            <p className="muted">
              아직 저장한 코스가 없어요. 당일치기 코스를 펼친 뒤 "이 코스 저장"을 눌러보세요.
            </p>
          ) : (
            courses.map((c) => {
              const expanded = openCourse === c.id;
              const resolved = courseStops(c);
              return (
                <div className="course clickable" key={c.id} role="button" tabIndex={0}
                  onClick={() => setOpenCourse(expanded ? null : c.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setOpenCourse(expanded ? null : c.id);
                    }
                  }}
                >
                  <h4>
                    {c.region} · {c.title}
                    <span className="course-toggle">{expanded ? "접기 ▴" : "자세히 ▾"}</span>
                  </h4>
                  <div className="course-route">
                    {c.stops.map((s, i) => (
                      <Fragment key={s.key}>
                        {i > 0 && <span className="arrow">→</span>}
                        <span>{s.name}</span>
                      </Fragment>
                    ))}
                  </div>
                  <p className="why">
                    {c.why} <span className="areas">({[...new Set(c.stops.map((s) => s.area))].join(" · ")})</span>
                  </p>
                  {expanded && (
                    <div className="course-detail" role="presentation"
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => e.stopPropagation()}
                    >
                      {resolved.length > 0 ? (
                        <StopList stops={resolved} />
                      ) : (
                        <p className="muted hint" style={{ marginTop: 8 }}>
                          데이터 재수집으로 이 코스의 장소 정보를 찾을 수 없어요.
                        </p>
                      )}
                      {resolved.length < c.stops.length && resolved.length > 0 && (
                        <p className="muted hint" style={{ margin: "6px 0 0" }}>
                          일부 장소는 데이터에서 사라져 표시하지 못했어요.
                        </p>
                      )}
                      <div className="saved-course-actions">
                        <button type="button" onClick={() => removeCourse(c.id)}>
                          <Icon name="trash" /> 코스 삭제
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </Ticket>
      </div>
    </>
  );
}
